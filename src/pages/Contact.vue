<template>
  <div class="row justify-content-center">
    <div class="col-lg-8">
      <div class="card shadow-lg p-5 card-hover animate__animated animate__fadeInUp">
        <h2 class="mb-4 text-center page-title">📩 Contact Us</h2>
        <form @submit.prevent="submit">
          <div class="form-floating mb-3">
            <input v-model="name" id="name" class="form-control" placeholder="Name" required />
            <label for="name">Name</label>
          </div>
          <div class="form-floating mb-3">
            <input v-model="email" id="email" type="email" class="form-control" placeholder="Email" required />
            <label for="email">Email</label>
          </div>
          <div class="form-floating mb-3">
            <textarea v-model="message" id="message" class="form-control" placeholder="Message" style="height:120px" required></textarea>
            <label for="message">Message</label>
          </div>
          <div class="text-center">
            <button class="btn btn-primary btn-lg px-5">Send</button>
          </div>
        </form>
        <div v-if="ok" class="alert alert-success mt-3 text-center">✅ Thanks! We’ll contact you soon.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const name = ref(''), email = ref(''), message = ref(''), ok = ref(false)
function submit(){
  ok.value = true
  name.value = email.value = message.value = ''
  setTimeout(()=> ok.value=false, 2500)
}
</script>
