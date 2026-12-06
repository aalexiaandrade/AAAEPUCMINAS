
<script setup lang="ts">
import { Icon } from '@iconify/vue'

const socialLinks = [
  {
    name: 'Instagram',
    icon: 'simple-icons:instagram',
    url: 'https://www.instagram.com/aaaepucminas/',
  },
  {
    name: 'YouTube',
    icon: 'simple-icons:youtube',
    url: '#',
  },
  {
    name: 'WhatsApp',
    icon: 'simple-icons:whatsapp',
    url: '#',
  },
]
</script>

<template>
  <footer class="bg-wine px-6 py-8">
    <!-- Redes sociais -->
    <div class="mx-auto flex max-w-7xl justify-center gap-6">
      <a
        v-for="social in socialLinks"
        :key="social.name"
        :href="social.url"
        :aria-label="social.name"
        target="_blank"
        rel="noopener noreferrer"
        class="text-2xl text-aaae-white transition-colors duration-200 hover:text-aaae-red"
      >
        <Icon :icon="social.icon" />
      </a>
    </div>

    <!-- Direitos autorais -->
    <div
      class="mx-auto mt-8 max-w-7xl border-t border-aaae-white/20 pt-5 text-center"
    >
      <p class="text-xs tracking-wide text-aaae-white/60">
        © {{ new Date().getFullYear() }} AAAE PUC Minas. Todos os direitos reservados.
      </p>
    </div>
  </footer>
</template>
