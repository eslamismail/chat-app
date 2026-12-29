<p align="center"><img src="https://laravel.com/img/logotype.min.svg" width="400"></p>

<p align="center">
<a href="https://travis-ci.org/laravel/framework"><img src="https://travis-ci.org/laravel/framework.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://poser.pugx.org/laravel/framework/d/total.svg" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://poser.pugx.org/laravel/framework/v/stable.svg" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://poser.pugx.org/laravel/framework/license.svg" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

-   [Simple, fast routing engine](https://laravel.com/docs/routing).
-   [Powerful dependency injection container](https://laravel.com/docs/container).
-   Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
-   Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
-   Database agnostic [schema migrations](https://laravel.com/docs/migrations).
-   [Robust background job processing](https://laravel.com/docs/queues).
-   [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Run in background

-   rename .env.example to .env
-   write on cmd or terminal docker-compose up --build -d

## Run with logs

-   rename .env.example to .env
-   write on cmd or terminal docker-compose up --build

## First run

-   docker exec post_app php artisan migrate
-   docker exec post_app php artisan passport:keys
-   docker exec post_app php artisan passport:client --personal --name="Personal Access Client"

## After updating dependencies

-   docker-compose up --build --renew-anon-volumes -d (otherwise the old vendor volume is reused)

## Mysql

-   username : root
-   password : testPassword

## developemnet mode for frontend

-   please write npm run dev

## production mode for frontend

-   please write npm run build it will compiled it /public/\_nuxt

## phpmyadmin

-   it works on port 8181
