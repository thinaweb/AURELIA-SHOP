<script setup>
import { RouterLink, RouterView, useRouter, useRoute } from 'vue-router'
import { ref } from 'vue'
import { useDarkMode } from './composables/Darkmode'
const { isDark, toggle } = useDarkMode()


const router = useRouter()
const route = useRoute()
const quickQuery = ref('')

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Collection', to: '/products' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Featured', to: '/featured' },
  { label: 'Categories', to: '/category' },
  { label: 'Search', to: '/search' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Profile', to: '/profile' }
]

const goSearch = () => {
  router.push({
    path: '/search',
    query: quickQuery.value.trim() ? { q: quickQuery.value.trim() } : {}
  })
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
  
    <div class="bg-black text-stone-200 text-xs uppercase tracking-wide overflow-hidden border-b border-amber-900/40">
  <div class="marquee-track py-2.5">
    <div v-for="n in 2" :key="n" class="marquee-group" :aria-hidden="n === 2">
      <span v-for="i in 6" :key="i" class="marquee-item">
        Authenticated Historical Artifacts &amp; Estate Curiosities
        <span class="text-amber-400 mx-6">✦</span>
      </span>
    </div>
  </div>
</div>

    
    <header class="bg-white/95 backdrop-blur border-b border-stone-200 sticky top-0 z-30">
      <div class="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center font-serif font-bold text-lg">
            A
          </div>
          <div class="flex flex-col leading-tight">
            <span class="font-serif text-xl font-bold tracking-wider text-stone-900">AURELIA</span>
            <span class="text-[10px] tracking-[0.22em] uppercase text-stone-500">
              Antiques &amp; Curios
            </span>
          </div>
        </RouterLink>

        <nav class="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-2.5 py-1.5 rounded-md text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition"
            active-class="bg-amber-800 text-white font-medium hover:bg-amber-800 hover:text-white"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <div class="flex items-center gap-2">
          <div class="relative">
            <input
              v-model="quickQuery"
              @keyup.enter="goSearch"
              type="text"
              placeholder="Search archive..."
              class="w-36 sm:w-44 pl-3 pr-7 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-amber-700"
            />
            <button
              @click="goSearch"
              title="Search"
              class="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-800 text-xs"
            >
              ⌕
            </button>
          </div>
          <RouterLink
            to="/profile"
            class="px-3 py-1.5 text-xs font-medium border border-stone-300 rounded-md bg-stone-50 hover:bg-stone-100"
          >
            Curator
          </RouterLink>
        </div>
      <!-- todo : darkMode -->
        <button type="button" @click="toggle" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
  class="w-10 h-10 flex items-center justify-center rounded-lg border border-stone-300 hover:bg-stone-100 transition">
  <!--todo :  sun -->
  <svg v-if="isDark" class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="4" />
    <path stroke-linecap="round" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4" />
  </svg>
  <!--todo:   moon -->
  <svg v-else class="w-5 h-5 text-stone-700" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
  </svg>
</button>
      </div>

      
    </header>

    
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
      <RouterView />
    </main>

    
    <footer class="bg-stone-950 text-stone-400 border-t border-stone-800 mt-12">
      <div class="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        <div>
          <p class="font-serif text-lg font-bold text-white tracking-wider">AURELIA</p>
          <p class="text-[10px] tracking-[0.2em] uppercase text-amber-400 mt-0.5">Antiques &amp; Curios</p>
          <p class="mt-3 leading-relaxed text-stone-400">
            Curated historical instruments, mid-century horology, fine ceramics, and heirloom collectibles.
          </p>
        </div>

        <div>
          <h3 class="text-white font-semibold uppercase tracking-wider mb-3">Archive Navigation</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/products" class="hover:text-amber-400">Full Collection</RouterLink></li>
            <li><RouterLink to="/featured" class="hover:text-amber-400">Featured Pieces</RouterLink></li>
            <li><RouterLink to="/new-arrivals" class="hover:text-amber-400">New Arrivals</RouterLink></li>
            <li><RouterLink to="/category" class="hover:text-amber-400">Browse Categories</RouterLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-semibold uppercase tracking-wider mb-3">Departments</h3>
          <ul class="space-y-2">
            <li><RouterLink :to="{ path: '/category', query: { type: 'Instruments' } }" class="hover:text-amber-400">Maritime &amp; Scientific Instruments</RouterLink></li>
            <li><RouterLink :to="{ path: '/category', query: { type: 'Clocks' } }" class="hover:text-amber-400">Horology &amp; Clocks</RouterLink></li>
            <li><RouterLink :to="{ path: '/category', query: { type: 'Cameras' } }" class="hover:text-amber-400">Vintage Optics &amp; Cameras</RouterLink></li>
            <li><RouterLink :to="{ path: '/category', query: { type: 'Ceramics' } }" class="hover:text-amber-400">Porcelain &amp; Ceramics</RouterLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-semibold uppercase tracking-wider mb-3">Visitor &amp; Curator</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/about" class="hover:text-amber-400">About &amp; Provenance</RouterLink></li>
            <li><RouterLink to="/contact" class="hover:text-amber-400">Contact Gallery</RouterLink></li>
            <li><RouterLink to="/profile" class="hover:text-amber-400">Curator Watchlist</RouterLink></li>
            <li><RouterLink to="/unknown-archive-404" class="hover:text-amber-400">Test 404 Archive Page</RouterLink></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 25s linear infinite;
}
.marquee-group {
  display: flex;
  flex-shrink: 0;
}
.marquee-item {
  white-space: nowrap;
}
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
</style>
