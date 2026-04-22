<template>
  <div class="login-view">
    <WebLoginPage />
  </div>
</template>

<script setup>
import WebLoginPage from '../components/auth/WebLoginPage.vue'
</script>

<style scoped>
.login-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>