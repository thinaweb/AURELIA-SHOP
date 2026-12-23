<script setup>
import { computed } from 'vue'
import { artifacts } from '../data/artifacts'
import PageBanner from '../components/PageBanner.vue'

const curatorProfile = {
  name: 'NUBB',
  role: 'Antique Collector',
  memberId: 'AUR-2026-001',
  location: 'Cambodia',
  joined: 'January 2026'
}

const savedIds = [1, 2, 4]

const savedArtifacts = computed(() => {
  return artifacts.filter(item => savedIds.includes(item.id))
})
</script>

<template>
  <div class="space-y-8">

    <PageBanner
      eyebrow="Collector Account"
      title="My Profile"
      subtitle="View your collector information and saved artifacts."
      image="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=80"
      :badgeText="`Member ID: ${curatorProfile.memberId}`"
    />

    <!-- Profile -->
    <div class="bg-white p-8 rounded-2xl border border-stone-200">

      <div class="flex flex-wrap items-center gap-5">

        

        <div>
          <p class="text-gold text-xs uppercase tracking-widest">
            Collector Account
          </p>

          <h2 class="page-title text-2xl font-bold mt-1">
            {{ curatorProfile.name }}
          </h2>

          <p class="text-sm text-stone-500 mt-1">
            {{ curatorProfile.role }}
          </p>
        </div>

      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8 pt-8 border-t border-stone-200">

        <div>
          <p class="text-xs text-stone-400">Member ID</p>
          <p class="font-semibold mt-1">{{ curatorProfile.memberId }}</p>
        </div>

        <div>
          <p class="text-xs text-stone-400">Location</p>
          <p class="font-semibold mt-1">{{ curatorProfile.location }}</p>
        </div>

        <div>
          <p class="text-xs text-stone-400">Member Since</p>
          <p class="font-semibold mt-1">{{ curatorProfile.joined }}</p>
        </div>

        <div>
          <p class="text-xs text-stone-400">Account Type</p>
          <p class="font-semibold mt-1">Standard Collector</p>
        </div>

      </div>
    </div>

    <!-- Watchlist -->
    <section>
      <div class="flex justify-between items-center mb-6">
        <h2 class="page-title text-2xl font-bold">
          My Watchlist
        </h2>

        <span class="text-sm text-stone-500">
          {{ savedArtifacts.length }} Saved Items
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="item in savedArtifacts"
          :key="item.id"
          class="bg-white rounded-xl border border-stone-200 overflow-hidden"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-48 object-cover"
          />

          <div class="p-5">
            <h3 class="page-title text-lg font-bold">
              {{ item.name }}
            </h3>

            <p class="text-xs text-stone-500 mt-2">
              {{ item.category }} · {{ item.era }}
            </p>

            <p class="font-bold text-forest mt-4">
              ${{ item.price }}
            </p>

            <RouterLink
              :to="`/products/${item.id}`"
              class="block text-center bg-forest text-white rounded-lg py-2.5 mt-4 text-sm hover:bg-gold transition"
            >
              View Artifact
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>