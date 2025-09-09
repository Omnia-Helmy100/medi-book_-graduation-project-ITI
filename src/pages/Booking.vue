<template>
  <section v-if="doctor">
    <h2 class="page-title mb-4 text-center">Book with {{ doctor.name }}</h2>

    <div class="row g-4">
      <!-- Doctor Card -->
      <div class="col-md-5">
        <div class="card card-hover h-100">
          <img :src="doctor.image" class="card-img-top" style="height:230px;object-fit:cover">
          <div class="card-body">
            <h5 class="card-title">{{ doctor.name }}</h5>
            <p class="text-muted">{{ doctor.specialty }} | {{ doctor.city }}</p>
            <p class="mt-2 mb-1 fw-bold">Available Slots:</p>
            <div class="d-flex flex-wrap gap-2">
              <span v-for="s in doctor.slots" :key="s" class="badge-soft">{{ s }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Form -->
      <div class="col-md-7">
        <div class="card p-4 shadow-sm animate__animated animate__fadeInUp">
          <h5 class="mb-3">Appointment Details</h5>
          <form @submit.prevent="submit">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Patient Name</label>
                <input v-model="name" class="form-control" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Phone</label>
                <input v-model="phone" class="form-control" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input type="email" v-model="email" class="form-control" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Date</label>
                <input type="date" v-model="date" class="form-control" required>
              </div>
              <div class="col-12">
                <label class="form-label">Time</label>
                <div class="d-flex flex-wrap gap-2">
                  <label v-for="s in doctor.slots" :key="s" class="btn btn-outline-primary btn-sm">
                    <input class="btn-check" type="radio" :value="s" v-model="time"> {{ s }}
                  </label>
                </div>
              </div>
            </div>
            <div class="mt-4 d-flex gap-2">
              <button class="btn btn-primary px-4" type="submit">Confirm Booking</button>
              <router-link to="/doctors" class="btn btn-outline-secondary">Back</router-link>
            </div>
            <div v-if="success" class="alert alert-success mt-3">
              ✅ Appointment booked successfully!
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <div v-else class="alert alert-warning">Doctor not found.</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { doctors } from '../data/doctors'
import { useAppointments } from '../composables/useAppointments'

const route = useRoute()
const id = Number(route.params.id)
const doctor = computed(() => doctors.find(d => d.id === id))

const name = ref('')
const phone = ref('')
const email = ref('')
const date = ref('')
const time = ref('')
const success = ref(false)

const { add } = useAppointments()

function submit () {
  if (!doctor.value) return
  if (!name.value || !phone.value || !email.value || !date.value || !time.value) return

  add({
    doctorId: doctor.value.id,
    doctorName: doctor.value.name,
    specialty: doctor.value.specialty,
    date: date.value,
    time: time.value,
    patientName: name.value,
    phone: phone.value,
    email: email.value
  })
  success.value = true
  name.value = phone.value = email.value = date.value = time.value = ''
}
</script>
