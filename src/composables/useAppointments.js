import { ref, computed, watch } from 'vue'

const STORE_KEY = 'appointments'

const state = ref(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'))

watch(state, (v) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(v))
}, { deep: true })

export function useAppointments () {
  const appointments = state

  function add(appt) { // {id, doctorId, doctorName, specialty, date, time, patientName, phone, email}
    appointments.value.push({ ...appt, createdAt: Date.now() })
  }
  function remove(createdAt) {
    appointments.value = appointments.value.filter(a => a.createdAt !== createdAt)
  }
  const count = computed(() => appointments.value.length)
  const upcoming = computed(() => appointments.value)

  return { appointments, add, remove, count, upcoming }
}
