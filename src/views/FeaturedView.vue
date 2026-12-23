<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'
import PageBanner from '../components/PageBanner.vue'

const featuredItems = computed(() => {
  return artifacts.filter(item => item.isFeatured)
})

const categories = computed(() => {
  return ['All', ...new Set(featuredItems.value.map(item => item.category))]
})

const activeCategory = ref('All')
const sortOrder = ref('default')

const visibleItems = computed(() => {
  let list = featuredItems.value

  if (activeCategory.value !== 'All') {
    list = list.filter(item => item.category === activeCategory.value)
  }

  if (sortOrder.value === 'az') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortOrder.value === 'za') {
    list = [...list].sort((a, b) => b.name.localeCompare(a.name))
  }

  return list
})

const criteria = [
  {
    number: '01',
    title: 'Design',
    text: 'Pieces with distinctive form, detail and visual character.'
  },
  {
    number: '02',
    title: 'History',
    text: 'Objects with a documented era, origin and story to tell.'
  },
  {
    number: '03',
    title: 'Craftsmanship',
    text: 'Work that shows exceptional skill and well preserved materials.'
  }
]
</script>

<template>
  <div class="space-y-10">

    <PageBanner
      eyebrow="Curator Selection"
      title="Featured Collection"
      subtitle="Explore a selection of special objects chosen for their design, history, and craftsmanship."
      image="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=80"
      primaryCtaText="View Full Collection"
      primaryCtaTo="/products"
    />

    <!-- Why featured -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div
        v-for="item in criteria"
        :key="item.number"
        class="p-6 rounded-2xl bg-white border border-stone-200"
      >
        <span class="text-xs font-bold text-amber-800">
          {{ item.number }}
        </span>
        <h3 class="font-serif font-bold text-lg mt-1">{{ item.title }}</h3>
        <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">
          {{ item.text }}
        </p>
      </div>
    </section>

    <!-- Toolbar -->
    <section class="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="category in categories"
          :key="category"
          @click="activeCategory = category"
          class="px-4 py-2 rounded-lg text-sm border transition"
          :class="
            activeCategory === category
              ? 'bg-amber-800 border-amber-800 text-white'
              : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600'
          "
        >
          {{ category }}
        </button>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-xs text-stone-500">
          {{ visibleItems.length }} of {{ featuredItems.length }} items
        </span>

        <select
          v-model="sortOrder"
          class="px-3 py-2 text-sm bg-[#FAF8F5] border border-stone-200 rounded-lg outline-none focus:border-amber-700"
        >
          <option value="default">Curator Order</option>
          <option value="az">Name A - Z</option>
          <option value="za">Name Z - A</option>
        </select>
      </div>
    </section>

    <!-- Items -->
    <div
      v-if="visibleItems.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <ArtifactCard
        v-for="item in visibleItems"
        :key="item.id"
        :item="item"
      />
    </div>

    <div v-else class="bg-white p-12 rounded-xl text-center border border-stone-200">
      <h2 class="page-title text-2xl">No Featured Items</h2>
      <p class="text-stone-500 mt-3">Try another category.</p>
    </div>

    <!-- CTA -->
    <section class="bg-stone-900 text-white p-8 sm:p-10 rounded-2xl text-center">
      <h2 class="font-serif text-2xl font-bold">Looking for More?</h2>
      <p class="text-sm text-stone-300 mt-2 max-w-xl mx-auto">
        Browse the full archive or see what has just arrived in the gallery.
      </p>
      <div class="flex flex-wrap justify-center gap-3 mt-6">
        <RouterLink
          to="/products"
          class="px-5 py-2.5 rounded-full bg-amber-700 hover:bg-amber-600 text-sm font-semibold transition"
        >
          Full Collection
        </RouterLink>
        <RouterLink
          to="/new-arrivals"
          class="px-5 py-2.5 rounded-full border border-stone-500 hover:bg-stone-800 text-sm font-semibold transition"
        >
          New Arrivals
        </RouterLink>
      </div>
    </section>

  </div>
</template>