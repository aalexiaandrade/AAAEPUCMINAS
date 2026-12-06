<script setup lang="ts">
import galera from '../assets/images/galera.jpeg'
import galera2 from '../assets/images/galera2.jpeg'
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
                    A ATLÉTICA
                </h1>
            </div>

        </section>

        <!-- QUEM SOMOS -->
        <section class="bg-aaae-white px-6 py-16 md:py-20">

            <div class="mx-auto max-w-3xl text-center">

                <h2 class="mb-8 text-3xl font-extrabold uppercase text-aaae-red md:text-4xl">
                    Quem somos nós?
                </h2>

                <p class="text-base leading-8 text-aaae-black/80 md:text-lg">
                    A Associação Atlética de Engenharia e Arquitetura da PUC Minas,
                    mais conhecida como Capetas, é responsável pela representação
                    esportiva dos cursos de Engenharia e Arquitetura.

                    <br /><br />

                    Desde 2012, construímos uma história marcada por dedicação, conquistas 
                    e, principalmente, pelo sentimento de pertencimento. Mais do que uma 
                    associação esportiva, somos uma comunidade que incentiva a participação 
                    dos estudantes, promove experiências e fortalece os laços que vão além 
                    da sala de aula.

                    <br /><br />
                    Dentro e fora das competições, carregamos nossas cores com orgulho, 
                    representando nossa instituição e mostrando que a força da nossa Atlética 
                    está em cada atleta, associado, membro da bateria, torcida e pessoa que 
                    faz parte dessa história.

                    <br /><br />

                    <b>Somos tradição, união, competitividade e paixão. Somos a Capetas.</b>
                </p>

                <!-- Imagem -->
                <img :src="galera2" alt="Torcida da Atlética Capetas"
                    class="mx-auto mt-10 h-52 w-full max-w-2xl rounded-lg object-cover" />
            </div>


        </section>

    </main>
</template>
