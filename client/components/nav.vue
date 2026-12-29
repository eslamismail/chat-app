<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow p-3">
    <div class="container-fluid">
      <nuxt-link to="/" class="navbar-brand">Post App</nuxt-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto">
          <li :class="`nav-item  ${is_active('index')}`">
            <nuxt-link to="/" class="nav-link">
              Home
              <span class="visually-hidden">(current)</span>
            </nuxt-link>
          </li>
          <li class="nav-item" :class="`nav-item  ${is_active('posts')}`">
            <nuxt-link to="/posts" class="nav-link">
              posts
              <span class="visually-hidden">(current)</span>
            </nuxt-link>
          </li>
          <li class="nav-item" :class="`nav-item  ${is_active('profile')}`">
            <nuxt-link to="/profile" class="nav-link">
              profile
              <span class="visually-hidden">(current)</span>
            </nuxt-link>
          </li>
        </ul>
        <ul class="navbar-nav mr-6">
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
              v-if="$session.user"
            >{{$session.user.name}}</a>
            <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
              <a
                href="#"
                @click.prevent="logout"
                :disabled="disabled ? true : false"
                :class="`dropdown-item ${disabled}`"
              >
                logout
                <span class="visually-hidden">(current)</span>
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
<script>
import axios from "axios";
import Cookie from "js-cookie";
export default {
  name: "Nav",
  data() {
    return {
      disabled: null
    };
  },
  created() {},
  methods: {
    is_active(className) {
      if (className == this.$route.name) {
        return "active";
      } else {
        return "";
      }
    },
    async logout() {
      this.disabled = "disabled";
      this.$loading.start();
      await axios
        .post("logout")
        .then(response => {
          this.$loading.finish();
          Echo.leave(`post`);
          Echo.leave(`post.${this.$session.user.id}`);
          Cookie.remove("token");
          this.$router.push({ path: "/login" });
          this.$message.success("Successfully Logout");
          delete axios.defaults.headers.common.authorization;
        })
        .catch(error => {
          this.$loading.finish();
          if (!error.response) {
            this.$message.error("netwrok error");
          } else if (error.response.status == 401) {
            this.$message.error(error.response.data.message);
          } else {
            this.$message.error(error.response.statusText);
          }
        });
    }
  }
};
</script>
<style scope>
ul > li > a {
  text-transform: capitalize;
}
.mr-6 {
  margin-right: 6rem !important;
}
</style>
