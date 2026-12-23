<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { artifacts } from '../data/artifacts'

const route = useRoute()

const product = computed(() => {
  return artifacts.find(item => item.id === Number(route.params.id))
})
</script>

<template>
  <div v-if="product" class="space-y-8">

    <RouterLink
      to="/products"
      class="text-sm text-forest hover:text-gold"
    >
      ← Back to Collection
    </RouterLink>

    <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden">

      <div class="grid grid-cols-1 md:grid-cols-2">

        <!-- Image -->
        <div class="bg-stone-100 min-h-[350px]">
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-full min-h-[350px] object-cover"
          />
        </div>

        <!-- Information -->
        <div class="p-8 sm:p-12 flex flex-col justify-center">

          <p class="text-gold uppercase tracking-widest text-xs font-bold">
            {{ product.category }}
          </p>

          <h1 class="page-title text-3xl sm:text-4xl mt-4">
            {{ product.name }}
          </h1>

          <p class="text-3xl font-bold text-forest mt-6">
            ${{ product.price }}
          </p>

          <p class="text-stone-600 leading-7 mt-6">
            {{ product.description }}
          </p>

          <div class="border-t border-stone-200 mt-8 pt-6 space-y-4">

            <div class="flex justify-between text-sm">
              <span class="text-stone-500">Category</span>
              <strong>{{ product.category }}</strong>
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-stone-500">Historical Era</span>
              <strong>{{ product.era }}</strong>
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-stone-500">Origin</span>
              <strong>{{ product.origin }}</strong>
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-stone-500">Condition</span>
              <strong>{{ product.condition }}</strong>
            </div>

          </div>

          <RouterLink to="/contact" class="gold-button text-center mt-8">
            Contact About This Item
          </RouterLink>

        </div>
      </div>
    </div>

  </div>

  <div v-else class="text-center py-20">
    <h1 class="page-title text-4xl">Artifact Not Found</h1>

    <p class="text-stone-500 mt-3">
      Sorry, this item does not exist in our collection.
    </p>

    <RouterLink to="/products" class="gold-button inline-block mt-6">
      Return to Collection
    </RouterLink>
  </div>
</template>