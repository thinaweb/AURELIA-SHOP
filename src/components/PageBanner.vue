<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  image: { type: String, required: true },
  primaryCtaText: { type: String, default: '' },
  primaryCtaTo: { type: [String, Object], default: '' },
  secondaryCtaText: { type: String, default: '' },
  secondaryCtaTo: { type: [String, Object], default: '' },
  dark: { type: Boolean, default: true },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <section
    class="relative rounded-2xl overflow-hidden border shadow-md"
    :class="dark ? 'bg-stone-950 text-white border-stone-800' : 'bg-white text-stone-900 border-stone-200'"
  >
    <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <div
  class="p-7 sm:p-10 flex flex-col justify-center relative z-10"
  :class="compact ? 'lg:col-span-9 lg:p-10' : 'lg:col-span-7 lg:p-12'">
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold"
            :class="
              dark
                ? 'bg-amber-500/15 border border-amber-400/30 text-amber-300'
                : 'bg-amber-50 border border-amber-200 text-amber-900'
            "
          >
            {{ eyebrow }}
          </span>
          
        </div>

        <h1 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-4">
          {{ title }}
        </h1>

        <p
          class="text-sm sm:text-base mt-3.5 max-w-2xl leading-relaxed"
          :class="dark ? 'text-stone-300' : 'text-stone-600'"
        >
          {{ subtitle }}
        </p>

        <div v-if="primaryCtaText || secondaryCtaText" class="mt-6 flex flex-wrap gap-3">
          <RouterLink
            v-if="primaryCtaText && primaryCtaTo"
            :to="primaryCtaTo"
            class="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition shadow-sm"
          >
            {{ primaryCtaText }}
          </RouterLink>
          <RouterLink
            v-if="secondaryCtaText && secondaryCtaTo"
            :to="secondaryCtaTo"
            class="px-5 py-2.5 border text-sm font-medium rounded-lg transition"
            :class="
              dark
                ? 'border-stone-600 hover:border-amber-400 text-stone-100'
                : 'border-stone-300 hover:bg-stone-100 text-stone-800'
            "
          >
            {{ secondaryCtaText }}
          </RouterLink>
        </div>
      </div>

      <div class="relative bg-stone-800" :class="compact ? 'lg:col-span-3 min-h-[140px] lg:min-h-[200px]' : 'lg:col-span-5 min-h-[230px] lg:min-h-[290px]'">
        <img :src="image" :alt="title" class="w-full h-full object-cover" />
        <div
          class="absolute inset-0"
          :class="
            dark
              ? 'bg-gradient-to-t lg:bg-gradient-to-r from-stone-950 via-stone-950/35 to-transparent'
              : 'bg-gradient-to-t lg:bg-gradient-to-r from-white via-white/25 to-transparent'
          "
        ></div>
      </div>
    </div>
  </section>
</template>
