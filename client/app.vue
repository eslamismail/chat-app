<template>
  <div>
    <loading />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
<script>
import Loading from "~/components/loading.vue";
export default {
  components: { Loading }
};
</script>
<style>
a {
  text-decoration: none;
}
</style>
