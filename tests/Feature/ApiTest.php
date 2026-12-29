<?php

namespace Tests\Feature;

use App\Events\CommentAdded;
use App\Events\LikePost;
use App\Events\PostCreate;
use App\Events\PostOwner;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Laravel\Passport\ClientRepository;
use Laravel\Passport\Passport;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $key = \phpseclib4\Crypt\RSA::createKey(2048);
        config([
            'passport.private_key' => (string) $key,
            'passport.public_key' => (string) $key->getPublicKey(),
        ]);
        app(ClientRepository::class)->createPersonalAccessGrantClient('Test');
    }

    private function signup(): string
    {
        return $this->postJson('/api/signup', [
            'name' => 'Tester',
            'email' => 'tester@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ])->assertOk()->json('access_token');
    }

    public function test_guests_are_rejected(): void
    {
        $this->getJson('/api/posts/all')->assertUnauthorized();
    }

    public function test_login(): void
    {
        $this->signup();

        $this->postJson('/api/login', ['email' => 'tester@example.com', 'password' => 'wrong'])
            ->assertUnauthorized();
        $this->postJson('/api/login', [
            'email' => 'tester@example.com', 'password' => 'secret123', 'remember_me' => true,
        ])->assertOk()->assertJsonStructure(['access_token', 'token_type', 'expires_at']);
    }

    public function test_post_like_comment_and_logout(): void
    {
        Event::fake([PostCreate::class, PostOwner::class, LikePost::class, CommentAdded::class]);
        $this->withToken($this->signup());

        $this->postJson('/api/posts', ['body' => 'Hello world'])->assertOk();
        $id = $this->getJson('/api/posts')->assertOk()->assertJsonCount(1)->json('0.id');
        $this->postJson("/api/posts/like/$id")->assertOk()->assertJson(['message' => 'post liked']);
        $this->postJson("/api/posts/$id/comments", ['comment' => 'Nice one'])->assertOk();
        $this->getJson('/api/posts/all')->assertOk()
            ->assertJsonCount(1, '0.likes')
            ->assertJsonPath('0.comments.0.text', 'Nice one');

        foreach ([PostCreate::class, PostOwner::class, LikePost::class, CommentAdded::class] as $event) {
            Event::assertDispatched($event);
        }

        $this->postJson('/api/logout')->assertOk();
        $this->assertSame(0, Passport::token()->count());
    }
}
