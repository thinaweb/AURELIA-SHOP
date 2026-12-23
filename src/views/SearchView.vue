<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'
import PageBanner from '../components/PageBanner.vue'

const route = useRoute()
const router = useRouter()

const keyword = ref(String(route.query.q || ''))

watch(
  () => route.query.q,
  (value) => {
    keyword.value = String(value || '')
  }
)

const submitSearch = () => {
  router.push({
    path: '/search',
    query: keyword.value.trim()
      ? { q: keyword.value.trim() }
      : {}
  })
}

const clearSearch = () => {
  keyword.value = ''
  router.push('/search')
}

const searchResults = computed(() => {
  const query = String(route.query.q || '').toLowerCase().trim()

  if (!query) return artifacts

  return artifacts.filter(item => {
    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.era.toLowerCase().includes(query) ||
      item.origin.toLowerCase().includes(query)
    )
  })
})

const suggestedTags = [
  'Antique',
  'Furniture',
  'Art',
  'Jewelry',
  'Fashion'
]

const applyTag = (tag) => {
  keyword.value = tag
  submitSearch()
}
</script>

<template>
  <div class="space-y-8">

    <PageBanner
  eyebrow="Archive Search Index"
  title="Search Our Collection"
  subtitle="Find antiques and historical objects using their names, categories, eras, or origins."
  image="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80"
  compact/>

    <!-- Search Form -->
    <div class="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200">

      <form @submit.prevent="submitSearch" class="flex flex-wrap gap-2">

        <input
          v-model="keyword"
          type="text"
          placeholder="Search artifacts..."
          class="flex-1 min-w-[200px] px-4 py-3 bg-cream border border-stone-300 rounded-lg outline-none focus:border-gold"
        />

        <button type="submit" class="gold-button">
          Search
        </button>

        <button
          type="button"
          @click="clearSearch"
          class="px-5 py-3 border border-stone-300 rounded-lg hover:bg-stone-100"
        >
          Reset
        </button>

      </form>

      <div class="flex flex-wrap gap-2 mt-5">
        <span class="text-xs text-stone-500 py-2">
          Quick Search:
        </span>

        <button
          v-for="tag in suggestedTags"
          :key="tag"
          @click="applyTag(tag)"
          class="bg-cream border border-stone-200 px-3 py-1.5 rounded-full text-xs hover:border-gold"
        >
          {{ tag }}
        </button>
      </div>

    </div>

    <!-- Results -->
    <div>
      <p class="text-sm text-stone-500 mb-5">
        Found {{ searchResults.length }} results
        <span v-if="route.query.q">
          for "{{ route.query.q }}"
        </span>
      </p>

      <div
        v-if="searchResults.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <ArtifactCard
          v-for="item in searchResults"
          :key="item.id"
          :item="item"
        />
      </div>

      <div v-else class="bg-white p-12 rounded-xl text-center">
        <h2 class="page-title text-2xl">
          No Matching Artifacts
        </h2>

        <p class="text-stone-500 mt-3">
          Try another keyword.
        </p>
      </div>
    </div>

  </div>
</template>