<template>
  <el-button :type="primary ? 'primary' : undefined" circle @click="$emit('click')">
    <slot>播放</slot>
  </el-button>
</template>

<script setup>
defineProps({ primary: { type: Boolean, default: false } })
</script>

<style scoped>
</style>
