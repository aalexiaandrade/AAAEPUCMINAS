<script setup lang="ts">
import fundo from '../assets/images/fundo-capetinha.jpeg'

const diretorias = [
    { nome: 'RH/Jurídico', assessoria: true },
    { nome: 'Financeiro', assessoria: true },
    { nome: 'Marketing', assessoria: true },
    { nome: 'Produtos', assessoria: true },
    { nome: 'Eventos', assessoria: true },
    { nome: 'Esportivo', assessoria: true, coordenacao: true },
    { nome: 'Torcida Organizada', assessoria: false },
]
</script>

<template>
    <main class="pt-[89px]">

        <!-- BANNER DA PÁGINA -->
        <section class="relative h-[280px] w-full overflow-hidden md:h-[320px]">

            <!-- Imagem -->
            <img :src="fundo" alt="Fundo Capetinhha" class="absolute inset-0 h-full w-full object-cover" />

            <!-- Camada escura -->
            <div class="absolute inset-0 bg-black/40"></div>

            <!-- Título -->
            <div class="absolute inset-0 flex items-center justify-center px-6">
                <h1 class="text-4xl font-extrabold tracking-[0.3em] text-aaae-white md:text-5xl">
                    ORGANOGRAMA
                </h1>
            </div>

        </section>



        <section class="bg-aaae-white px-6 py-16 md:py-20">

            <!-- TÍTULO -->
            <div class="mx-auto mb-16 max-w-5xl text-center">
                <h2 class="text-3xl font-extrabold uppercase tracking-wider text-wine md:text-4xl">
                    Nossa estrutura
                </h2>

                <p class="mt-4 text-base text-aaae-black/70">
                    Conheça as pessoas e as diretorias que constroem a Atlética.
                </p>
            </div>

            <div class="mx-auto max-w-6xl">

                <!-- PRESIDÊNCIA E CONSELHEIRO -->
                <div class="relative flex flex-col items-center">

                    <!-- Presidente e Vice -->
                    <div class="flex w-full flex-col items-center">

                        <div class="w-full max-w-xs rounded-xl bg-wine px-8 py-5 text-center shadow-lg">
                            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                                Presidência
                            </span>

                            <h3 class="mt-1 text-xl font-extrabold uppercase tracking-wider text-white">
                                Presidente
                            </h3>
                        </div>

                        <div class="h-8 w-px bg-wine/40"></div>

                        <div class="w-full max-w-xs rounded-xl bg-wine px-8 py-5 text-center shadow-lg">
                            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                                Vice-presidência
                            </span>

                            <h3 class="mt-1 text-xl font-extrabold uppercase tracking-wider text-white">
                                Vice-presidente
                            </h3>
                        </div>

                    </div>

                    <!-- CONSELHEIRO FLUTUANTE -->
                    <div class="mt-6 w-full max-w-xs rounded-xl border-2 border-wine/30 bg-white px-6 py-5 text-center shadow-sm
                        lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-64 lg:-translate-y-1/2">

                        <span class="text-xs font-semibold uppercase tracking-[0.2em] text-wine/70">
                            Apoio à gestão
                        </span>

                        <h3 class="mt-1 text-lg font-extrabold uppercase tracking-wider text-wine">
                            Conselheiro
                        </h3>

                        <p class="mt-2 text-xs leading-relaxed text-aaae-black/60">
                            Atua junto à gestão, sem vínculo de subordinação.
                        </p>
                    </div>

                    <!-- CONEXÃO COM DIRETORIAS -->
                    <div class="h-12 w-px bg-wine/40"></div>

                </div>

                <!-- DIRETORIAS CENTRALIZADAS -->
                <div class="flex flex-wrap items-stretch justify-center gap-6">

                    <div v-for="diretoria in diretorias" :key="diretoria.nome"
                        class="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">

                        <div
                            class="h-full overflow-hidden rounded-xl border border-wine/20 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                            <!-- DIRETOR -->
                            <div class="bg-wine px-5 py-5 text-center">
                                <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                                    Diretoria
                                </p>

                                <h3 class="mt-1 text-lg font-extrabold uppercase tracking-wide text-white">
                                    {{ diretoria.nome }}
                                </h3>
                            </div>

                            <!-- ASSESSORIA -->
                            <div v-if="diretoria.assessoria" class="p-4">

                                <div class="rounded-lg bg-aaae-white px-4 py-3 text-center">
                                    <p class="text-xs font-bold uppercase tracking-wider text-wine">
                                        Assessoria
                                    </p>
                                </div>

                                <!-- COORDENAÇÃO ESPORTIVA -->
                                <div v-if="diretoria.coordenacao" class="mt-3">
                                    <div class="rounded-lg bg-aaae-white px-4 py-3 text-center">
                                        <p class="text-xs font-bold uppercase tracking-wider text-wine">
                                            Coordenação esportiva
                                        </p>
                                    </div>

                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


    </main>
</template>