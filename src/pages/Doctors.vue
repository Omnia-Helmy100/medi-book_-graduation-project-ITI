<template>
  <section>
    <h2 class="page-title text-center mb-4">Our Doctors</h2>

    <!-- Search & Filter -->
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="input-group">
          <span class="input-group-text bg-primary text-white">🔎</span>
          <input v-model="q" type="text" class="form-control" placeholder="Search by name…" />
        </div>
      </div>
      <div class="col-md-4">
        <select v-model="spec" class="form-select">
          <option value="">All Specialties</option>
          <option v-for="s in specialties" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>
      <div class="col-md-2 d-grid">
        <button class="btn btn-outline-secondary" @click="reset">Reset</button>
      </div>
    </div>

    <!-- Doctors List -->
    <div class="row">
      <div v-for="d in filtered" :key="d.id" class="col-md-4 mb-4">
        <DoctorCard :doctor="d" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import DoctorCard from '../components/DoctorCard.vue'
import { doctors, SPECIALTIES } from '../data/doctors'

const q = ref('')
const spec = ref('')
const specialties = SPECIALTIES

const filtered = computed(() =>
  doctors.filter(d => {
    const byName = d.name.toLowerCase().includes(q.value.toLowerCase())
    const bySpec = spec.value ? d.specialty === spec.value : true
    return byName && bySpec
  })
)
function reset(){ q.value=''; spec.value='' }
</script>
