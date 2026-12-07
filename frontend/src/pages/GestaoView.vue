<script setup lang="ts">
import galera from '../assets/images/galera.jpeg'

const integrantes = [
    {
        nome: 'Luiz',
        cargo: 'Presidente',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/presidente.jpg',
    },
    {
        nome: 'Aléxia Andrade',
        cargo: 'Vice-presidente',
        telefone: '(31) 98271-6174',
        foto: '/images/gestao/vice-presidente.jpg',
    },
    {
        nome: 'Alexandre',
        cargo: 'Conselheiro',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/presidente.jpg',
    },
    {
        nome: 'Borges',
        cargo: 'Diretoria de Torcida Organizada',
        telefone: '(31) 98271-6174',
        foto: '/images/gestao/vice-presidente.jpg',
    },
    {
        nome: 'Nome do integrante',
        cargo: 'Diretoria de Rh/Jurídico',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/tesoureiro.jpg',
    },
    {
        nome: 'Ana',
        cargo: 'Diretoria de Marketing',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/tesoureiro.jpg',
    },
    {
        nome: 'Izabela',
        cargo: 'Diretoria de Financeiro',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/tesoureiro.jpg',
    },
    {
        nome: 'Victor',
        cargo: 'Diretoria de Esportes',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/presidente.jpg',
    },
    {
        nome: 'Bruna Melo',
        cargo: 'Diretoria de Eventos',
        telefone: '(31) 98271-6174',
        foto: '/images/gestao/vice-presidente.jpg',
    },
    {
        nome: 'Lucas',
        cargo: 'Diretoria de Produtos',
        telefone: '(31) 99999-9999',
        foto: '/images/gestao/tesoureiro.jpg',
    },

]

</script>

<template>
    <main class="pt-[89px]">

        <!-- BANNER DA PÁGINA -->
        <section class="relative h-[280px] w-full overflow-hidden md:h-[320px]">

            <!-- Imagem -->
            <img :src="galera" alt="Torcida da Atlética Capetas" class="absolute inset-0 h-full w-full object-cover" />

            <!-- Camada escura -->
            <div class="absolute inset-0 bg-black/40"></div>

            <!-- Título -->
            <div class="absolute inset-0 flex items-center justify-center px-6">
                <h1 class="text-4xl font-extrabold tracking-[0.3em] text-aaae-white md:text-5xl">
                    GESTÃO 2026
                </h1>
            </div>

        </section>


        <!-- GESTÃO -->

        <!-- APRESENTAÇÃO DA ATLÉTICA -->
        <section class="bg-aaae-white px-6 py-16 md:py-20">

            <div class="mx-auto max-w-4xl">

                <!-- TEXTO INSTITUCIONAL -->
                <div class="space-y-6 text-center text-base leading-8 text-aaae-black/80 md:text-lg">

                    <p>
                        A Associação Atlética Acadêmica de Arquitetura e Engenharia da PUC Minas,
                        Capetas, tem como missão fortalecer o esporte universitário, promover a
                        integração entre os estudantes e proporcionar experiências que tornam a
                        vida acadêmica muito mais do que uma passagem pela universidade.
                        Queremos transformar alunos em pessoas que vestem nosso manto com orgulho,
                        vivem nossas cores e carregam consigo o sentimento de fazer parte dessa história.
                    </p>

                    <p>
                        Acreditamos que a experiência universitária vai muito além das salas de aula.
                        É construída nas quadras, nos campos, nas piscinas, nos tatames, nas pistas,
                        nas arquibancadas e em cada momento compartilhado. Por isso, trabalhamos para
                        incentivar o esporte, valorizar nossos atletas, promover a convivência e criar
                        oportunidades para que cada estudante encontre seu espaço dentro da Atlética.
                    </p>

                    <p>
                        Desde 2012, construímos uma trajetória marcada por conquistas, dedicação,
                        tradição e união. Temos orgulho de tudo o que já representamos e,
                        principalmente, de todas as pessoas que fizeram e continuam fazendo parte
                        dessa história. Nosso compromisso é manter esse legado vivo, fortalecer
                        nossa comunidade e fazer com que cada integrante se sinta representado,
                        acolhido e parte de algo maior.
                    </p>

                    <p class="pt-2 font-extrabold text-wine">
                        Somos feitos de pessoas, movidos pelo esporte e unidos por um mesmo manto.
                        Somos a Capetas, a Maior da PUC Minas!
                    </p>

                </div>


            </div>

            <!-- TÍTULO DA GESTÃO -->
            <div id="integrantes" class="mx-auto mb-12 mt-20 max-w-5xl scroll-mt-28 text-center">

                <h2 class="text-3xl font-extrabold uppercase tracking-wider text-wine md:text-4xl">
                    Gestão
                </h2>

                <p class="mt-3 text-sm text-aaae-black/60 md:text-base">
                    Conheça as pessoas que fazem a nossa Atlética acontecer.
                </p>

                <div class="mt-10 flex justify-center">
                    <a href="#integrantes"
                        class="inline-flex items-center justify-center rounded-md bg-wine px-8 py-4 text-sm font-bold uppercase tracking-wider text-aaae-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-aaae-black hover:shadow-lg">
                        Conheça as áreas
                    </a>
                </div>

            </div>


            <!-- INTEGRANTES -->
            <div class="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-16">

                <article v-for="integrante in integrantes" :key="integrante.nome"
                    class="flex w-full max-w-xs flex-col items-center text-center sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]">
                    <!-- FOTO -->
                    <img :src="integrante.foto" :alt="`Foto de ${integrante.nome}`"
                        class="h-44 w-44 rounded-full border-4 border-wine/10 object-cover" />

                    <!-- INFORMAÇÕES -->
                    <h2 class="mt-5 text-xl font-extrabold text-wine">
                        {{ integrante.nome }}
                    </h2>

                    <p class="mt-1 text-sm font-semibold text-aaae-black">
                        {{ integrante.cargo }}
                    </p>

                    <p class="mt-2 text-sm text-aaae-black/70">
                        {{ integrante.telefone }}
                    </p>

                    <p class="mt-8 text-xs font-semibold tracking-wider text-aaae-black/50">
                        CARGO SEM FINS LUCRATIVOS!
                    </p>
                </article>

            </div>

        </section>
    </main>
</template>
