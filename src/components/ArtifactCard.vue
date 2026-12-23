<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  item: { type: Object, required: true }
})
</script>

<template>
  <RouterLink
    :to="`/products/${item.id}`"
    class="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-amber-700 hover:shadow-md transition group flex flex-col"
  >
    <div class="relative aspect-[4/3] bg-stone-100 overflow-hidden">
      <img
        :src="item.image"
        :alt="item.name"
        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />
      <span
        v-if="item.badge"
        class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/85 text-amber-300 text-[11px] uppercase tracking-wider"
      >
        {{ item.badge }}
      </span>
    </div>

    <div class="p-5 flex flex-col flex-1">
      <p class="text-[11px] uppercase tracking-[0.15em] text-amber-800 font-semibold">
        {{ item.category }} • {{ item.era }}
      </p>
      <h3 class="font-serif text-lg font-bold mt-1 group-hover:text-amber-800 transition">
        {{ item.name }}
      </h3>
      <p class="text-xs text-stone-500 mt-1">{{ item.origin }}</p>

      <div class="mt-auto pt-4 flex items-center justify-between">
        <span class="text-lg font-bold text-emerald-800">${{ item.price }}</span>
        <span class="text-xs text-amber-800 font-medium">View Detail →</span>
      </div>
    </div>
  </RouterLink>
</template>