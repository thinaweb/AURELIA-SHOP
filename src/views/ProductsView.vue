<script setup>
import { ref, computed } from 'vue'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'
import PageBanner from '../components/PageBanner.vue'

const sortBy = ref('default')

const sortedArtifacts = computed(() => {
  const list = [...artifacts]

  if (sortBy.value === 'price-asc') {
    return list.sort((a, b) => a.price - b.price)
  }

  if (sortBy.value === 'price-desc') {
    return list.sort((a, b) => b.price - a.price)
  }

  if (sortBy.value === 'name') {
    return list.sort((a, b) => a.name.localeCompare(b.name))
  }

  return list
})
</script>

<template>
  <div class="space-y-8">

    <PageBanner
      eyebrow="Complete Archive Catalog"
      title="Our Collection"
      subtitle="Explore our collection of antiques, furniture, jewelry, and historical objects."
      image="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=80"
      :badgeText="`${artifacts.length} Collection Items`"
      primaryCtaText="Browse Categories"
      primaryCtaTo="/category"
      secondaryCtaText="Search"
      secondaryCtaTo="/search"
    />

    <!-- Sort -->
    <div class="bg-white p-5 rounded-xl border border-stone-200 flex flex-wrap justify-between items-center gap-4">

      <p class="text-sm text-stone-600">
        Showing {{ sortedArtifacts.length }} artifacts
      </p>

      <div class="flex items-center gap-3">
        <label class="text-sm text-stone-600">
          Sort by:
        </label>

        <select
          v-model="sortBy"
          class="border border-stone-300 rounded-lg px-4 py-2 bg-cream text-sm"
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name: A-Z</option>
        </select>
      </div>
    </div>

    <!-- Products -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ArtifactCard
        v-for="item in sortedArtifacts"
        :key="item.id"
        :item="item"
      />
    </div>

  </div>
</template>