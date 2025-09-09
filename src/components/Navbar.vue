<template>
  <nav class="navbar navbar-expand-lg navbar-light custom-navbar">
    <div class="container">
      <!-- Logo & Title -->
      <router-link class="navbar-brand d-flex align-items-center" to="/">
        <i class="bi bi-heart-pulse-fill me-2"></i>
        <span class="fw-bold">MedBook</span>
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Links -->
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'Home' }" exact-active-class="active">
              Home
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'Doctors' }" exact-active-class="active">
              Doctors
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'MyAppointments' }" exact-active-class="active">
              My Appointments
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'Contact' }" exact-active-class="active">
              Contact
            </router-link>
          </li>
        </ul>

        <!-- Dark Mode Toggle -->
        <button @click="toggleTheme" class="btn btn-sm theme-toggle ms-3">
          <i :class="dark ? 'bi bi-sun-fill' : 'bi bi-moon-fill'"></i>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const dark = ref(false)
function toggleTheme () {
  dark.value = !dark.value
  document.body.classList.toggle('dark-mode', dark.value)
}
</script>

<style scoped>
.custom-navbar {
  background-color: #2196f3; 
  padding: 0.8rem 1rem;
  border-radius: 0 0 15px 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}
.navbar-brand {
  color: white !important;
  font-size: 1.3rem;
}
.navbar-brand i {
  font-size: 1.4rem;
  color: white;
}
.nav-link {
  color: white !important;
  margin: 0 8px;
  font-weight: 500;
}
.nav-link.active {
  background: rgba(255,255,255,0.3);
  border-radius: 8px;
  padding: 5px 12px;
}
.theme-toggle {
  background: transparent;
  color: white;
  font-size: 1.3rem;
}
</style>
