<template>
  <MenuEmpleados/>
  <router-view></router-view>
</template>

<script>
import MenuEmpleados from './components/MenuEmpleados.vue';

export default {
  name: 'App',
  components: {
    MenuEmpleados
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
