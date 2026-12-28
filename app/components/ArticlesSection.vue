<script setup lang="ts">
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, X } from '@lucide/vue'
import type { ArticleItem } from '~/config/clinic'

const { clinic } = useActiveClinic()
const { t, ui, isRtl } = useSiteLocale()

const activeArticle = ref<ArticleItem | null>(null)
</script>

<template>
  <section id="articles" class="py-20 lg:py-28 bg-white dark:bg-[#0E1620]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="max-w-2xl mx-auto text-center space-y-3 mb-14" data-aos="fade-up">
        <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
          {{ t(ui.articles.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {{ t(ui.articles.title) }}
        </h2>
        <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {{ t(ui.articles.subtitle) }}
        </p>
      </div>

      <!-- Articles Grid -->
      <div class="grid md:grid-cols-3 gap-7">
        <article
          v-for="(article, idx) in clinic.articles"
          :key="article.id"
          data-aos="fade-up"
          :data-aos-delay="idx * 90"
          @click="activeArticle = article"
          class="group cursor-pointer rounded-2xl overflow-hidden bg-[#FAF9F6] dark:bg-[#131C26] border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
        >
          <div class="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="article.image"
              :alt="t(article.title)"
              class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            >
            <span class="absolute top-3 start-3 rounded-lg bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] shadow-sm">
              {{ t(article.category) }}
            </span>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <div class="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span class="inline-flex items-center gap-1">
                  <Calendar class="w-3.5 h-3.5" />
                  {{ t(article.date) }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <Clock class="w-3.5 h-3.5" />
                  {{ t(article.readTime) }}
                </span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#0F6B6E] dark:group-hover:text-[#2DD4BF] transition-colors leading-snug">
                {{ t(article.title) }}
              </h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {{ t(article.excerpt) }}
              </p>
            </div>

            <div class="pt-3 border-t border-slate-200/70 dark:border-slate-800">
              <span class="inline-flex items-center gap-2 text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF]">
                <BookOpen class="w-4 h-4" />
                <span>{{ t(ui.articles.readMore) }}</span>
                <ArrowLeft v-if="isRtl" class="w-4 h-4" />
                <ArrowRight v-else class="w-4 h-4" />
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Article Reader Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="activeArticle"
          class="fixed inset-0 z-[80] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          @click.self="activeArticle = null"
        >
          <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#131C26] shadow-2xl border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              :aria-label="t(ui.articles.closeModal)"
              @click="activeArticle = null"
              class="absolute top-4 end-4 z-10 h-10 w-10 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
            >
              <X class="w-5 h-5" />
            </button>

            <img
              :src="activeArticle.image"
              :alt="t(activeArticle.title)"
              class="w-full h-64 object-cover"
            >

            <div class="p-6 sm:p-8 space-y-4">
              <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span class="rounded-lg bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 px-3 py-1 font-semibold text-[#0F6B6E] dark:text-[#2DD4BF]">
                  {{ t(activeArticle.category) }}
                </span>
                <span>{{ t(activeArticle.date) }}</span>
                <span>•</span>
                <span>{{ t(activeArticle.readTime) }}</span>
              </div>

              <h3 class="text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {{ t(activeArticle.title) }}
              </h3>

              <p class="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ t(activeArticle.content) }}
              </p>

              <div class="pt-4 flex justify-end">
                <button
                  type="button"
                  @click="activeArticle = null"
                  class="rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm px-5 py-2.5 cursor-pointer"
                >
                  {{ t(ui.articles.closeModal) }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
