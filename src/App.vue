
<template>
  <div id="app">
    <NavbarVue />
    <router-view />
  </div>
</template>

<script>
import NavbarVue from './components/NavbarVue.vue'

export default {
  name: 'App',
  components: {
    NavbarVue
  }
}
</script>

<style>
body {
  margin: 0;
  background-color: #f0f0f0;
}

#app {
  padding-top: 60px;
}
</style>
