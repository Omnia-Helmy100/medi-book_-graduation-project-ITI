<template>
  <div>
    <Navbar />
    <div class="container py-4">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>
