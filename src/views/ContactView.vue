<script setup>
import { ref } from 'vue'
import PageBanner from '../components/PageBanner.vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  submitted.value = true

  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}
</script>

<template>
  <div class="space-y-8">

    <PageBanner
      eyebrow="Get in Touch"
      title="Contact Aurelia"
      subtitle="Have a question about an artifact? Send us a message."
      image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80"
    />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

      
      <div class="relative overflow-hidden bg-forest text-white rounded-2xl p-8 sm:p-10 flex flex-col h-full">

        
        <div class="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-amber-400/10"></div>
        <div class="absolute -bottom-20 -left-20 w-64 h-64 rounded-full border border-amber-300/20"></div>

        <div class="relative">

          <h2 class="font-serif text-3xl sm:text-4xl mt-2 text-black text-center">
            Contact Information
          </h2>

          <div class="w-23 h-0.5 bg-amber-400 mt-4"></div>

          <p class="text-stone-600 text-sm leading-7 mt-5 max-w-md">
            Feel free to contact us for questions, collection information,
            or general inquiries.
          </p>
        </div>

        <div class="relative space-y-4 mt-9">

          
          <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-300/40 transition">
            <div class="shrink-0 w-12 h-12 rounded-full bg-amber-400/15 border border-amber-300/30 flex items-center justify-center">
              <svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 7l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
              </svg>
            </div>
            <div>
              <p class="text-black text-[11px] uppercase tracking-widest">Email</p>
              <p class="mt-1 font-medium text-gray-500">info@aurelia-gallery.com</p>
            </div>
          </div>

          
          <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-300/40 transition">
            <div class="shrink-0 w-12 h-12 rounded-full bg-amber-400/15 border border-amber-300/30 flex items-center justify-center">
              <svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <div>
              <p class="text-black text-[11px] uppercase tracking-widest">Location</p>
              <p class="mt-1 font-medium text-gray-500">Cambodia</p>
            </div>
          </div>

          
          <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-300/40 transition">
            <div class="shrink-0 w-12 h-12 rounded-full bg-amber-400/15 border border-amber-300/30 flex items-center justify-center">
              <svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 2" />
              </svg>
            </div>
            <div>
              <p class="text-black text-[11px] uppercase tracking-widest">Opening Hours</p>
              <p class="mt-1 font-medium text-gray-500">Monday - Saturday - 9:00 AM - 5:00 PM</p>
            </div>
          </div>

        </div>

      </div>

      <div class="bg-white rounded-2xl border border-stone-200 p-8">

        <h2 class="page-title text-2xl font-bold mb-6">
          Send Us a Message
        </h2>

        <div
          v-if="submitted"
          class="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg mb-5 text-sm"
        >
          Your message was submitted in this demo.
        </div>

        <form @submit.prevent="submitForm" class="space-y-5">

          <div>
            <label class="text-sm font-semibold block mb-2">
              Your Name
            </label>

            <input
              v-model="form.name"
              type="text"
              required
              class="form-input"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label class="text-sm font-semibold block mb-2">
              Email Address
            </label>

            <input
              v-model="form.email"
              type="email"
              required
              class="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label class="text-sm font-semibold block mb-2">
              Subject
            </label>

            <input
              v-model="form.subject"
              type="text"
              required
              class="form-input"
              placeholder="Enter subject"
            />
          </div>

          <div>
            <label class="text-sm font-semibold block mb-2">
              Message
            </label>

            <textarea
              v-model="form.message"
              required
              rows="5"
              class="form-input resize-none"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button type="submit" class="gold-button w-full bg-stone-500 h-10">
            Send Message
          </button>

        </form>

      </div>
    </div>

  </div>
</template>

<style scoped>
.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d6d3d1;
  border-radius: 7px;
  background: #faf8f5;
  outline: none;
}

.form-input:focus {
  border-color: #A87935;
}
</style>