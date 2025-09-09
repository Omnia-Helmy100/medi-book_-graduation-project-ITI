<template>
  <section class="appointments-page">
    <h2 class="page-title text-center mb-5 animate__animated animate__fadeInDown">
      <i class="bi bi-calendar-check me-2"></i>
      <span class="gradient-text">My Appointments</span>
    </h2>

    <!-- لو في حجوزات -->
    <div 
      v-if="appointments.length" 
      class="table-responsive animate__animated animate__fadeInUp"
    >
      <table class="table table-hover align-middle shadow-sm appointments-table">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Specialty</th>
            <th>Date</th>
            <th>Time</th>
            <th>Patient</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in appointments" :key="a.createdAt" class="animate__animated animate__fadeInUp">
            <td><i class="bi bi-person-badge me-2 text-primary"></i>{{ a.doctorName }}</td>
            <td>
              <span class="badge bg-gradient">{{ a.specialty }}</span>
            </td>
            <td><i class="bi bi-calendar-event me-2 text-success"></i>{{ a.date }}</td>
            <td><i class="bi bi-clock me-2 text-warning"></i>{{ a.time }}</td>
            <td><i class="bi bi-person-circle me-2 text-info"></i>{{ a.patientName }}</td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-danger cancel-btn" @click="remove(a.createdAt)">
                <i class="bi bi-x-circle me-1"></i> Cancel
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- لو مفيش حجوزات -->
    <div
      v-else
      class="empty-state d-flex flex-column align-items-center justify-content-center p-5 animate__animated animate__zoomIn"
    >
      <i class="bi bi-calendar-x display-1 text-primary mb-3 pulse-icon"></i>
      <h4 class="mb-2">You don't have any appointments yet.</h4>
      <p class="text-muted mb-4">Book your first appointment now!</p>
      <router-link to="/doctors" class="btn btn-primary btn-lg shadow-sm animate__animated animate__pulse animate__infinite">
        <i class="bi bi-person-plus me-2"></i> Book a Doctor
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { useAppointments } from "../composables/useAppointments"

const { appointments, remove } = useAppointments()
</script>

<style scoped>
.appointments-page {
  padding: 2rem 1rem;
}
.page-title {
  font-weight: 800;
  font-size: 1.8rem;
  color: #0077b6; 
}
.gradient-text {
  display: inline-block;
  background: linear-gradient(45deg, #0077b6, #00b4d8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent; /* fallback handled by .page-title color */
}

.appointments-table {
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}
.appointments-table thead {
  background: linear-gradient(45deg, #0077b6, #00b4d8);
  color: #fff;
  font-weight: 600;
}
.appointments-table tbody tr {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.appointments-table tbody tr:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 15px rgba(0,0,0,0.1);
}

.cancel-btn {
  transition: all 0.2s ease;
}
.cancel-btn:hover {
  transform: scale(1.05);
}

.badge.bg-gradient {
  background: linear-gradient(45deg, #90e0ef, #00b4d8);
  color: #fff !important;
  font-weight: 500;
  border-radius: 8px;
  padding: 0.4rem 0.6rem;
}

/* حالة عدم وجود مواعيد */
.empty-state {
  background: #f0f8ff;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
  max-width: 600px;
  margin: auto;
}
.empty-state h4 {
  font-weight: 700;
  color: #0077b6;
}
.empty-state p {
  color: #666;
}
.pulse-icon {
  animation: pulse 1.5s infinite;
}
@keyframes pulse {
  0% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(1); opacity: 0.9; }
}
</style>