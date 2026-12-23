<script setup>
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="min-h-[500px] flex items-center justify-center">

    <div class="bg-white border border-stone-200 rounded-2xl p-10 sm:p-16 text-center max-w-xl w-full">

      <p class="text-gold uppercase tracking-[0.3em] text-xs font-bold">
        Page Not Found
      </p>

      <h1 class="font-serif text-8xl text-forest font-bold mt-5">
        404
      </h1>

      <h2 class="font-serif text-2xl mt-5">
        This Page Does Not Exist
      </h2>

      <p class="text-stone-500 text-sm leading-7 mt-4">
        Sorry, we could not find the page you are looking for.
        The requested address was:
      </p>

      <code class="block bg-cream p-3 rounded-lg mt-4 text-xs text-rose-700 break-all">
        {{ route.fullPath }}
      </code>

      <div class="flex flex-wrap justify-center gap-3 mt-8">

        <RouterLink to="/" class="gold-button">
          Back to Home
        </RouterLink>

        <RouterLink
          to="/products"
          class="border border-stone-300 px-5 py-3 rounded-lg text-sm hover:bg-cream"
        >
          Browse Collection
        </RouterLink>

      </div>

    </div>
  </div>
</template>