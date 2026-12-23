<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { artifacts } from '../data/artifacts'
import ArtifactCard from '../components/ArtifactCard.vue'

const featuredItems = artifacts.filter(item => item.isFeatured).slice(0, 3)

const slides = [
  {
    title: 'PRESERVING HISTORY',
    subtitle: 'Discover rare antiques and timeless treasures from different eras.',
    image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'TIMELESS CRAFTSMANSHIP',
    subtitle: 'Explore beautiful objects with stories worth remembering.',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'DISCOVER SOMETHING RARE',
    subtitle: 'Find unique pieces carefully presented in our collection.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80'
  }
]



const activeSlide = ref(0)
let timer

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % slides.length
}

onMounted(() => {
  timer = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="space-y-16">

    <!-- Hero -->
    <section class="relative min-h-[480px] rounded-2xl overflow-hidden bg-forest">

      <img
        :src="slides[activeSlide].image"
        class="absolute inset-0 w-full h-full object-cover opacity-40"
        alt="Antique gallery exhibition"
      />

      <div class="absolute inset-0 bg-gradient-to-r from-[#17271F] via-[#17271F]/80 to-transparent"></div>

      <div class="relative z-10 p-8 sm:p-16 max-w-3xl text-white min-h-[480px] flex flex-col justify-center">

        <p class="text-amber-300 uppercase tracking-[0.3em] text-xs">
          Welcome to Aurelia Gallery
        </p>

        <h1 class="font-serif text-4xl sm:text-6xl font-bold mt-6 leading-tight">
          {{ slides[activeSlide].title }}
        </h1>

        <p class="text-stone-200 mt-5 leading-7 max-w-xl">
          {{ slides[activeSlide].subtitle }}
        </p>

        <div class="flex flex-wrap gap-3 mt-8">
          <RouterLink to="/products" class="gold-button">
            Explore Collection
          </RouterLink>

          <RouterLink
            to="/about"
            class="border border-white/50 px-6 py-3 rounded-lg hover:bg-white/10"
          >
            Learn More
          </RouterLink>
        </div>

        <div class="flex gap-2 mt-10">
          <button
            v-for="(slide, index) in slides"
            :key="index"
            @click="activeSlide = index"
            class="h-2 rounded-full transition-all"
            :class="activeSlide === index ? 'w-8 bg-amber-400' : 'w-2 bg-white/50'"
            :aria-label="`Show slide ${index + 1}`"
          ></button>
        </div>

      </div>
    </section>

    <!-- Introduction -->
    <section class="text-center max-w-3xl mx-auto">
      <p class="text-gold uppercase tracking-[0.25em] text-xs font-bold">
        Our Collection
      </p>

      <h2 class="page-title text-3xl sm:text-4xl mt-3">
        Stories Behind Every Object
      </h2>

      <p class="text-stone-600 leading-7 mt-5">
        Aurelia brings together unique antiques, historical objects,
        and beautiful craftsmanship. Explore our collection and
        discover the stories behind each piece.
      </p>
    </section>

    <!-- Featured -->
    <section>
      <div class="flex justify-between items-end mb-7">
        <div>
          <p class="text-gold uppercase tracking-widest text-xs font-bold">
            Handpicked for You
          </p>

          <h2 class="page-title text-3xl mt-2">
            Featured Collection
          </h2>
        </div>

        <RouterLink to="/featured" class="text-sm text-forest hover:text-gold">
          View All →
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ArtifactCard
          v-for="item in featuredItems"
          :key="item.id"
          :item="item"
        />
      </div>
    </section>

    <!-- Categories -->
    <section class="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200">
      <div class="text-center mb-8">
        <p class="text-gold uppercase tracking-widest text-xs font-bold">
          Explore
        </p>

        <h2 class="page-title text-3xl mt-2">
          Browse Categories
        </h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 ">
        <RouterLink
          v-for="category in ['Antique', 'Furniture', 'Art', 'Jewelry', 'Fashion']"
          :key="category"
          :to="{ path: '/category', query: { type: category } }"
          class="p-6 text-center bg-cream rounded-xl border border-stone-200 hover:border-gold hover:text-gold transition hover:border-orange-400"
        >
          <span class="font-serif text-lg font-bold">
            {{ category }}
          </span>
        </RouterLink>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="bg-forest text-white rounded-2xl p-8 sm:p-12 flex flex-wrap justify-between items-center gap-6">
      <div>
        <p class="text-amber-500 uppercase tracking-widest text-xs">
          Just Arrived
        </p>

        <h2 class="font-serif text-3xl mt-3 text-black">
          Discover Our Latest Pieces
        </h2>

        <p class="text-stone-800 mt-3">
          Explore newly added treasures in our gallery.
        </p>
      </div>

      <RouterLink to="/new-arrivals" class="gold-button">
        Explore New Arrivals
      </RouterLink>
    </section>

  </div>
</template>