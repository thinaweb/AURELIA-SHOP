<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'
import PageBanner from '../components/PageBanner.vue'

const route = useRoute()
const router = useRouter()

const categories = ['All', 'Antique', 'Furniture', 'Art', 'Jewelry', 'Fashion']
const selectedCategory = computed(() => (route.query.type ? String(route.query.type) : 'All'))

const chooseCategory = (cat) => {
  if (cat === 'All') {
    router.push({ path: '/category' })
  } else {
    router.push({ path: '/category', query: { type: cat } })
  }
}

const filteredArtifacts = computed(() => {
  if (selectedCategory.value === 'All') return artifacts
  return artifacts.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <div class="space-y-8">
    <PageBanner
      eyebrow="Department Classification"
      title="Categories"
      subtitle=""
      image="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80"
    />

    <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
      <div class="mb-4">
        <span class="text-xs font-semibold uppercase tracking-wider text-stone-500">Select Category</span>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="chooseCategory(cat)"
          class="px-4 py-2 rounded-lg text-sm font-medium border transition"
          :class="
            selectedCategory === cat
              ? 'bg-amber-800 text-white border-amber-800 shadow-sm'
              : 'bg-[#FAF8F5] text-stone-700 border-stone-300 hover:bg-stone-100'
          "
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ArtifactCard v-for="item in filteredArtifacts" :key="item.id" :item="item" />
    </div>
  </div>
</template>