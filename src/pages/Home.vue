<template>
  <section class="home-page">
    <!-- Hero Section -->
    <div
      class="hero text-center d-flex flex-column justify-content-center align-items-center mb-5 animate__animated animate__fadeIn"
    >
      <h1 class="fw-bold display-5 mb-3 text-primary">
        <i class="bi bi-heart-pulse-fill me-2"></i>
        Find & Book Your Doctor Online
      </h1>
      <p class="lead mb-4 text-primary">
        Easy way to book your appointment with preferred doctor. Save your time and forget about waiting.
      </p>

      <!-- Search Box -->
      <div class="input-group search-box shadow-sm mt-3">
        <input
          v-model="query"
          type="text"
          class="form-control"
          placeholder="Search doctors by name or specialty..."
        />
        <button
         class="btn btn-primary"
         @click="$router.push({ name: 'Doctors', query: { q: query } })"
         >
         <i class="bi bi-search"></i>
        </button>

      </div>
    </div>

    <!-- How It Works -->
    <h3 class="text-center mb-4 fw-bold text-primary">
      <i class="bi bi-lightbulb-fill me-2"></i> How It Works
    </h3>
    <div class="row g-4 mb-5">
      <div v-for="(step, i) in steps" :key="i" class="col-md-4">
        <div
          class="card text-center p-4 h-100 shadow-sm card-hover animate__animated animate__fadeInUp"
        >
          <i :class="step.icon" class="fs-2 text-primary mb-3"></i>
          <h5 class="fw-bold">{{ step.title }}</h5>
          <p class="text-muted">{{ step.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Popular Specialties -->
    <h3 class="text-center mb-4 fw-bold text-primary">
      <i class="bi bi-stars me-2"></i> Popular Specialties
    </h3>
    <div class="row g-4">
      <div v-for="(spec, i) in specialties" :key="i" class="col-md-3">
        <div
          class="card text-center p-4 h-100 shadow-sm card-hover animate__animated animate__fadeInUp"
        >
          <i :class="spec.icon" class="fs-2 text-primary mb-3"></i>
          <h6 class="fw-bold">{{ spec.title }}</h6>
          <router-link
            to="/doctors"
            class="btn btn-primary btn-sm mt-2"
          >Find Doctor</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const query = ref("");

const steps = [
  { icon: "bi bi-search", title: "Find a Doctor", desc: "Search by specialty, name, or location to find the right doctor for you." },
  { icon: "bi bi-calendar-check", title: "Book Appointment", desc: "Choose a convenient date and time for your appointment." },
  { icon: "bi bi-chat-heart", title: "Get Consultation", desc: "Visit the doctor and get the best medical consultation." },
];

const specialties = [
  { icon: "bi bi-heart-fill", title: "Cardiologist" },
  { icon: "bi bi-droplet-fill", title: "Dermatologist" },
  { icon: "fa-solid fa-tooth", title: "Dentist" },
  { icon: "bi bi-people-fill", title: "Pediatrician" },
];
</script>

<style scoped>
.home-page {
  background: #f5f8fd;
  padding: 2rem 0;
  min-height: 100vh;
}

.hero {
  background: url("https://media.istockphoto.com/id/2210915135/photo/doctor-holding-a-stethoscope-behind-their-back-in-a-clinical-setting.webp?a=1&b=1&s=612x612&w=0&k=20&c=LHH-UbwPuffQaeQowTTIf4JG2u5XE-m_FFSFYOKvDV8=")
    no-repeat center center/cover;
  background-color: transparent !important;
  min-height: 70vh;
  border-radius: 12px;
  padding: 3rem 1rem;
}

.search-box {
  max-width: 500px;
  border-radius: 50px;
  overflow: hidden;
  background: #fff;
  z-index: 10;
}
.search-box input {
  border: none;
  padding: 0.8rem 1rem;
}
.search-box input:focus {
  box-shadow: none;
  outline: none;
}

.card-hover {
  transition: all 0.3s ease;
  border-radius: 12px;
}
.card-hover:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
}
</style>
