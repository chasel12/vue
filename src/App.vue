<template>
  <div id="app">
    <router-view />
    <Player />
  </div>
</template>

<script setup>
import Player from '@/components/player/Player.vue'
</script>

<style lang="scss">
#app {
  min-height: 100vh;
  background: #ffffff;
}
</style>


