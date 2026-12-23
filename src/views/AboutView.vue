<script setup>
import PageBanner from '../components/PageBanner.vue'
</script>

<template>
  <div class="space-y-10">
    <PageBanner
      eyebrow="About Aurelia Gallery"
      title="Preserving Craftsmanship Across Centuries"
      subtitle="Aurelia Antiques & Curios is a digital gallery for displaying antiques, vintage clocks and historical works."
      image="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80"
      primaryCtaText="Explore Collection"
      primaryCtaTo="/products"
      secondaryCtaText="Contact Gallery"
      secondaryCtaTo="/contact"
    />

    <section class="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200 shadow-sm">
      <h2 class="font-serif text-2xl font-bold">Our Curation Pillars</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <div class="p-5 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
          <span class="text-xs font-bold text-amber-800">01. AUTHENTICATION</span>
          <h3 class="font-serif font-bold text-lg mt-1">Historical Verification</h3>
          <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">
            Examine the materials, engravings and production era of each piece.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
          <span class="text-xs font-bold text-amber-800">02. PRESERVATION</span>
          <h3 class="font-serif font-bold text-lg mt-1">Gentle Conservation</h3>
          <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">
            Preserve the original form and natural patina without losing historical value.
          </p>
        </div>
        <div class="p-5 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
          <span class="text-xs font-bold text-amber-800">03. CURATION</span>
          <h3 class="font-serif font-bold text-lg mt-1">Modern Presentation</h3>
          <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">
            Organize data into a system that is easy to search by category and keyword.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>