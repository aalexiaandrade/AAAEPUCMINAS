<script setup lang="ts">
import wallpaper from '../assets/images/fundo-capetinha.jpeg'
</script>

<template>
    <!-- HERO / CAPA -->
    <section class="relative h-screen w-full overflow-hidden">

        <img :src="wallpaper" alt="Wallpaper Capetinha" class="absolute inset-0 h-full w-full object-cover" />

        <div class="absolute inset-0 bg-black/50"></div>

        <div class="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <h1 class="text-5xl font-extrabold tracking-widest text-aaae-white md:text-7xl">
                A.A.A.E
            </h1>

            <p class="mt-12 text-sm font-semibold tracking-[0.2em] text-aaae-white md:text-lg">
                ASSOCIAÇÃO ATLÉTICA DE ENGENHARIA E ARQUITETURA
            </p>
        </div>
    </section>
    <!-- NÚMEROS DA ATLÉTICA -->
    <section class="bg-wine px-6 py-16 text-aaae-white">
        <ul class="mx-auto grid max-w-7xl grid-cols-1 gap-10 text-center sm:grid-cols-3">

            <li>
                <strong class="block text-4xl font-extrabold md:text-5xl">15</strong>
                <span class="mt-2 block text-sm font-semibold uppercase tracking-widest">
                    Anos de história
                </span>
            </li>

            <li>
                <strong class="block text-4xl font-extrabold md:text-5xl">40</strong>
                <span class="mt-2 block text-sm font-semibold uppercase tracking-widest">
                    Modalidades
                </span>
            </li>

            <li>
                <strong class="block text-4xl font-extrabold md:text-5xl">+300</strong>
                <span class="mt-2 block text-sm font-semibold uppercase tracking-widest">
                    Atletas
                </span>
            </li>

        </ul>

    </section>
    <!-- APRESENTAÇÃO DA ATLÉTICA -->
    <section class="bg-aaae-black px-6 py-20 text-aaae-white">
        <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">

            <!-- Primeiro conteúdo -->
            <article
                class="flex items-center justify-center text-center md:min-h-64 md:border-r md:border-aaae-white/30 md:pr-12">
                <h2 class="text-4xl font-extrabold leading-tight md:text-5xl">
                    Sua Torcida, Voz
                    <span class="block text-aaae-red">e Coração.</span>
                </h2>
            </article>

            <!-- Segundo conteúdo -->
            <article class="flex flex-col justify-center md:pl-4">
                <h3 class="mb-6 text-2xl font-extrabold uppercase tracking-wide text-aaae-red">
                    Quem somos nós?
                </h3>

                <p class="text-base leading-relaxed text-aaae-white/80">
                    Fundada em 2013, a AAAE é o órgão oficial de representação esportiva
                    dos cursos de Engenharia e Arquitetura da PUC Minas, mais conhecida
                    como Capetas.

                    Ao organizar diversos eventos e campeonatos, nossa Atlética busca
                    sempre fomentar a vida universitária fora das salas de aula e,
                    sobretudo, impulsionar o esporte universitário.
                </p>

                <button name="Nossa história"></button>
            </article>

        </div>
    </section>

</template>
