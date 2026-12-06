<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

import '../assets/base.css'

import brasao from '../assets/images/brasao.png'

const menuOpen = ref(false)

const links = [
  { name: 'A Atlética', path: '/sobre' },
  { name: 'Esportivo', path: '/modalidades' },
  { name: 'Eventos', path: '/eventos' },
  { name: 'Galeria', path: '/galeria' },
  { name: 'Parcerias', path: '/parcerias' },
  { name: 'Lojinha', path: '/lojinha' },
]
</script>

<template>
  <header class="fixed top-0 z-50 w-full border-b border-white/10 bg-[#900000]/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

      <!-- LOGO -->
      <RouterLink to="/" class="leading-none">
        <img :src="brasao" alt="Brasão da AAAE PUC Minas" class="h-20 w-auto object-contain" />
      </RouterLink>

      <!-- NAVEGAÇÃO DESKTOP -->
      <nav class="hidden items-center gap-8 md:flex">
        <RouterLink v-for="link in links" :key="link.path" :to="link.path"
          class="text-x font-bold uppercase tracking-wider text-[#FDFAF5] transition hover:text-[#FF0000]"
          active-class="![#FF0000" ]>
          {{ link.name }}
        </RouterLink>
      </nav>

      <!-- MENU MOBILE -->
      <button class="text-2xl text-white md:hidden" @click="menuOpen = !menuOpen" aria-label="Abrir menu">
        {{ menuOpen ? '✕' : '☰' }}
      </button>

    </div>

    <!-- NAVEGAÇÃO MOBILE -->
    <nav v-if="menuOpen" class="flex flex-col gap-5 border-t border-white/10 bg-black px-6 py-6 md:hidden">
      <RouterLink v-for="link in links" :key="link.path" :to="link.path" @click="menuOpen = false"
        class="text-sm font-bold uppercase tracking-wider text-white">
        {{ link.name }}
      </RouterLink>
    </nav>

  </header>
</template>
