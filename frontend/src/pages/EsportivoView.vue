
<script setup lang="ts">
import fundo from '../assets/images/fundo-capetinha.jpeg'
import { Icon } from '@iconify/vue'

interface Equipe {
    modalidade: string
    categoria: string
    imagem: string
    coordenador: string
    telefone: string
}

const equipes: Equipe[] = [
    {
        modalidade: 'Atletismo',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/atletismo.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Basquete',
        categoria: 'Feminino',
        imagem: new URL('../assets/images/modalidades/basquetef.jpg', import.meta.url).href,
        coordenador: 'Nome da coordenadora',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Basquete',
        categoria: 'Masculino',
        imagem: new URL('../assets/images/modalidades/basquetem.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Cheerleader',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/cheerleader.jpg', import.meta.url).href,
        coordenador: 'Nome da coordenadora',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Futebol',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/futebol.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Futsal',
        categoria: 'Feminino',
        imagem: new URL('../assets/images/modalidades/futsalf.jpg', import.meta.url).href,
        coordenador: 'Nome da coordenadora',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Futsal',
        categoria: 'Masculino',
        imagem: new URL('../assets/images/modalidades/futsalm.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Handebol',
        categoria: 'Feminino',
        imagem: new URL('../assets/images/modalidades/handf.jpg', import.meta.url).href,
        coordenador: 'Nome da coordenadora',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Handebol',
        categoria: 'Masculino',
        imagem: new URL('../assets/images/modalidades/handebol-masc.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Lutas',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/lutas.jpeg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Natação',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/natacao.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Peteca',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/peteca.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Tênis de Campo',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/tenis-campo.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Tênis de Mesa',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/tenisdemesa.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Vôlei',
        categoria: 'Feminino',
        imagem: new URL('../assets/images/modalidades/voleif.jpg', import.meta.url).href,
        coordenador: 'Nome da coordenadora',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Vôlei',
        categoria: 'Masculino',
        imagem: new URL('../assets/images/modalidades/voleim.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
    {
        modalidade: 'Xadrez',
        categoria: 'Misto',
        imagem: new URL('../assets/images/modalidades/xadrez.jpg', import.meta.url).href,
        coordenador: 'Nome do coordenador',
        telefone: '5531999999999',
    },
]
</script>

<template>
    <main class="pt-[89px]">

        <!-- BANNER -->
        <section class="relative h-[280px] w-full overflow-hidden md:h-[320px]">

            <img
                :src="fundo"
                alt="Fundo Capetinha"
                class="absolute inset-0 h-full w-full object-cover"
            />

            <div class="absolute inset-0 bg-black/40"></div>

            <div class="absolute inset-0 flex items-center justify-center px-6">
                <h1 class="text-4xl font-extrabold tracking-[0.3em] text-aaae-white md:text-5xl">
                    ESPORTIVO
                </h1>
            </div>

        </section>

        <!-- MODALIDADES -->
        <section class="bg-aaae-white px-6 py-16 md:py-20">

            <!-- TÍTULO -->
            <div class="mx-auto mb-14 max-w-5xl text-center">
                <h2 class="text-3xl font-extrabold uppercase tracking-wider text-wine md:text-4xl">
                    Nossas modalidades
                </h2>

                <p class="mt-4 text-base text-aaae-black/70">
                    Conheça nossas equipes e seus respectivos coordenadores.
                </p>
            </div>

            <!-- CARDS -->
            <div class="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">

                <article
                    v-for="(equipe, index) in equipes"
                    :key="`${equipe.modalidade}-${equipe.categoria}`"
                    class="group flex h-[390px] w-full max-w-sm flex-col overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                    <!-- IMAGEM -->
                    <div class="relative h-56 shrink-0 overflow-hidden">

                        <img
                            :src="equipe.imagem"
                            :alt="`${equipe.modalidade} ${equipe.categoria}`"
                            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                        <div class="absolute bottom-4 left-5">
                            <h3 class="text-2xl font-extrabold uppercase tracking-wide text-white">
                                {{ equipe.modalidade }}
                            </h3>

                            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                                {{ equipe.categoria }}
                            </span>
                        </div>

                    </div>

                    <!-- INFORMAÇÕES -->
                    <div class="flex flex-1 flex-col justify-center p-6">

                        <p class="text-xs font-bold uppercase tracking-[0.15em] text-wine">
                            Coordenador(a)
                        </p>

                        <h4 class="mt-2 text-lg font-bold text-aaae-black">
                            {{ equipe.coordenador }}
                        </h4>

                        <!-- CONTATO -->
                        <a
                            :href="`https://wa.me/${equipe.telefone.replace(/\D/g, '')}`"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-wine transition hover:text-wine/60"
                        >
                            <Icon icon="mdi:whatsapp" width="20" />
                            Entrar em contato
                        </a>

                    </div>

                </article>

            </div>

        </section>

    </main>
</template>
