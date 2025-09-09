<template>
  <div class="card card-hover h-100">
    <img :src="doctor.image" class="card-img-top rounded-top" style="height:180px; object-fit:cover">
    <div class="card-body">
      <h5 class="card-title mb-1">{{ doctor.name }}</h5>
      <p class="mb-1 text-secondary">{{ doctor.specialty }} | {{ doctor.city }}</p>
      <small class="text-muted d-block mb-3">Slots: {{ doctor.slots.join(", ") }}</small>
      <router-link class="btn btn-primary w-100" :to="`/booking/${doctor.id}`">
        Book Now
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({ doctor: Object })
</script>
