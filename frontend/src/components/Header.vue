
<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

import brasao from '../assets/images/brasao.png'

const menuOpen = ref(false)
const mobileAboutOpen = ref(false)

const links = [
  {
    name: 'A Atlética',
    children: [
      { name: 'Quem somos', path: '/sobre' },
      { name: 'Gestão 2027', path: '/gestao' },
      { name: 'Organograma', path: '/organograma' },
    ],
  },
  { name: 'Esportivo', path: '/modalidades' },
  { name: 'Eventos', path: '/eventos' },
  { name: 'Galeria', path: '/galeria' },
  { name: 'Parcerias', path: '/parcerias' },
  { name: 'Lojinha', path: '/lojinha' },
]
</script>

<template>
  <header
    class="fixed top-0 z-50 w-full border-b border-aaae-white/10 bg-wine/90 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-center gap-12 px-6 py-3">

      <!-- LOGO -->
      <RouterLink to="/" class="shrink-0">
        <img
          :src="brasao"
          alt="Brasão da AAAE PUC Minas"
          class="h-16 w-auto object-contain"
        />
      </RouterLink>

      <!-- NAVEGAÇÃO DESKTOP -->
      <nav class="hidden items-center gap-8 md:flex">

        <!-- A ATLÉTICA -->
        <div class="group relative">
          <span
            class="cursor-pointer text-sm font-bold uppercase tracking-wider text-aaae-white transition-colors duration-200 hover:text-aaae-red group-hover:text-aaae-red"
          >
            A Atlética
          </span>

          <!-- SUBMENU -->
          <div
            class="invisible absolute left-0 top-full w-48 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
          >
            <div class="overflow-hidden rounded-md bg-wine shadow-xl">
              <RouterLink
                v-for="item in links[0].children"
                :key="item.path"
                :to="item.path"
                class="block px-5 py-3 text-sm font-bold uppercase tracking-wider text-aaae-white transition-colors duration-200 hover:bg-aaae-black/20 hover:text-aaae-red"
              >
                {{ item.name }}
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- DEMAIS LINKS -->
        <RouterLink
          v-for="link in links.slice(1)"
          :key="link.path"
          :to="link.path"
          class="text-sm font-bold uppercase tracking-wider text-aaae-white transition-colors duration-200 hover:text-aaae-red"
          active-class="!text-aaae-red"
        >
          {{ link.name }}
        </RouterLink>
      </nav>

      <!-- MENU MOBILE -->
      <button
        class="text-2xl text-aaae-white md:hidden"
        @click="menuOpen = !menuOpen"
        aria-label="Abrir menu"
      >
        {{ menuOpen ? '✕' : '☰' }}
      </button>
    </div>

    <!-- NAVEGAÇÃO MOBILE -->
    <nav
      v-if="menuOpen"
      class="flex flex-col items-center gap-5 border-t border-aaae-white/10 bg-wine px-6 py-6 md:hidden"
    >
      <!-- A ATLÉTICA MOBILE -->
      <div class="flex flex-col items-center gap-4">
        <button
          class="text-sm font-bold uppercase tracking-wider text-aaae-white transition-colors hover:text-aaae-red"
          @click="mobileAboutOpen = !mobileAboutOpen"
        >
          A Atlética
        </button>

        <div
          v-if="mobileAboutOpen"
          class="flex flex-col items-center gap-4"
        >
          <RouterLink
            v-for="item in links[0].children"
            :key="item.path"
            :to="item.path"
            @click="menuOpen = false"
            class="text-xs font-medium uppercase tracking-wider text-aaae-white/80 hover:text-aaae-red"
          >
            {{ item.name }}
          </RouterLink>
        </div>
      </div>

      <!-- DEMAIS LINKS MOBILE -->
      <RouterLink
        v-for="link in links.slice(1)"
        :key="link.path"
        :to="link.path"
        @click="menuOpen = false"
        class="text-sm font-bold uppercase tracking-wider text-aaae-white transition-colors hover:text-aaae-red"
      >
        {{ link.name }}
      </RouterLink>
    </nav>
  </header>
</template>
