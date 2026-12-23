<script setup>
import { computed } from 'vue'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'
import PageBanner from '../components/PageBanner.vue'

const newItems = computed(() => {
  return artifacts.filter(item => item.isNew)
})
</script>

<template>
  <div class="space-y-8">

    <PageBanner
      eyebrow="Freshly Acquired"
      title="New Arrivals"
      subtitle="Discover the latest additions to the Aurelia antique collection."
      image="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80"
      :badgeText="`${newItems.length} New Additions`"
      primaryCtaText="Explore Collection"
      primaryCtaTo="/products"
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ArtifactCard
        v-for="item in newItems"
        :key="item.id"
        :item="item"
      />
    </div>

  </div>
</template>