<script setup lang="ts">
import galera from '../assets/images/galera.jpeg'

const areas = [
    {
        nome: 'Presidência',
        descricao: 'A Presidência é responsável por direcionar estrategicamente a Atlética, representando a instituição perante a universidade, parceiros e comunidade acadêmica. Atua na definição de objetivos, na busca por novas oportunidades, no fortalecimento de parcerias e na tomada de decisões importantes para o crescimento da associação. Também acompanha o trabalho das diretorias, promovendo a integração entre os setores e garantindo que todos caminhem alinhados com os valores e propósitos da atlética.',
    },
    {
        nome: 'Vice-Presidência',
        descricao: 'A Vice-Presidência atua diretamente na organização e no acompanhamento das atividades da diretoria, garantindo que os projetos e objetivos da gestão sejam colocados em prática. É responsável por distribuir demandas, monitorar resultados, acompanhar prazos e auxiliar na resolução de desafios do dia a dia. Também oferece suporte à Presidência e às demais diretorias, contribuindo para uma gestão integrada, organizada e eficiente.',
    },
    {
        nome: 'Conselheiro',
        descricao: 'O Conselheiro atua como uma referência de experiência e orientação para a gestão da Atlética, contribuindo com os conhecimentos adquiridos durante sua trajetória, especialmente no período em que esteve à frente da Presidência. Sua função é acompanhar o desenvolvimento da gestão, oferecer aconselhamento à diretoria, compartilhar experiências e auxiliar na tomada de decisões estratégicas quando necessário. Também contribui para preservar a história, os valores e a continuidade institucional da Capetas, fortalecendo a conexão entre as diferentes gestões.',
    },
    {
        nome: 'Torcida Organizada',
        descricao: 'A Diretoria de Torcida Organizada é responsável por mobilizar, organizar e fortalecer a torcida da Capetas, promovendo o apoio às equipes e incentivando a participação dos estudantes nas competições. Atua na organização da presença da torcida em jogos e campeonatos, criação de ações de incentivo, preparação de materiais de apoio e integração entre atletas e torcedores. Também trabalha para fortalecer a identidade, a união e o sentimento de pertencimento à Atlética, fazendo da arquibancada uma extensão do nosso manto.',
    },
    {
        nome: 'RH/Jurídico',
        descricao: 'A Diretoria de RH/Jurídico é responsável pela gestão de pessoas e pelo suporte jurídico e administrativo da Atlética. Atua no recrutamento, integração e acompanhamento dos membros da diretoria e colaboradores, organização de processos internos, controle de documentos e registros institucionais. Também acompanha questões burocráticas, contratos, regulamentos e demais demandas jurídicas, garantindo que as atividades da Capetas estejam alinhadas às normas e aos procedimentos necessários para seu funcionamento.',
    },
    {
        nome: 'Marketing',
        descricao: 'A Diretoria de Marketing é responsável por construir, fortalecer e comunicar a identidade da Atlética, garantindo que sua história, seus valores e suas conquistas sejam representados em todos os canais de comunicação. Atua no planejamento estratégico de conteúdo, criação de artes e materiais gráficos, produção de vídeos, gerenciamento das redes sociais e divulgação de eventos, campanhas e ações esportivas. Também desenvolve estratégias de engajamento, relacionamento com o público e fortalecimento de parcerias, aproximando a Capetas de seus associados e da comunidade acadêmica.',
    },
    {
        nome: 'Financeiro',
        descricao: 'A Diretoria Financeira é responsável por administrar e planejar os recursos financeiros da Atlética, garantindo uma gestão transparente, organizada e sustentável. Atua no controle de receitas e despesas, pagamentos e recebimentos, elaboração de orçamentos, acompanhamento do fluxo de caixa e prestação de contas. Também auxilia no planejamento financeiro de eventos, projetos e ações das demais diretorias, buscando a melhor utilização dos recursos disponíveis.',
    },
    {
        nome: 'Esportes',
        descricao: 'A Diretoria de Esportes é responsável por coordenar e desenvolver todas as modalidades esportivas da Atlética, promovendo a participação dos estudantes e incentivando o esporte universitário. Atua na organização de treinos, seletivas, amistosos e competições, além de acompanhar atletas, treinadores e colaboradores. Também gerencia materiais esportivos, auxilia na estruturação das equipes e busca oportunidades para ampliar a participação da Capetas em campeonatos e eventos esportivos, sempre incentivando a dedicação, o respeito e o espírito de equipe.',
    },
    {
        nome: 'Eventos',
        descricao: 'A Diretoria de Eventos é responsável por planejar, organizar e executar os eventos promovidos pela Atlética, desde festas e confraternizações até ações de integração da comunidade acadêmica. Atua na elaboração de cronogramas, organização de equipes, controle de orçamentos, negociação com fornecedores e desenvolvimento de parcerias. Seu objetivo é proporcionar experiências marcantes, fortalecer o espírito universitário e criar momentos que aproximem ainda mais os integrantes da Capetas.',
    },
    {
        nome: 'Produtos',
        descricao: 'A Diretoria de Produtos é responsável por planejar, desenvolver e administrar os produtos oficiais da Atlética, fortalecendo sua identidade e aproximando ainda mais os estudantes da Capetas. Atua na criação e escolha de coleções, desenvolvimento de peças e acessórios, negociação com fornecedores, organização de pedidos, controle de estoque e acompanhamento das vendas e entregas. Também busca identificar tendências e ouvir a comunidade acadêmica para desenvolver produtos que representem a história, as cores e a personalidade da Atlética, incentivando o sentimento de pertencimento e orgulho de vestir nosso manto.',
    },
    {
        nome: 'Coordenadores',
        descricao: 'Os Coordenadores Esportivos são fundamentais para o funcionamento e desenvolvimento das modalidades esportivas da Atlética. Atuam no apoio à organização das equipes, comunicação com atletas e treinadores, acompanhamento de treinos, divulgação de informações e controle das demandas de cada modalidade. Também auxiliam na organização de competições, seletivas e atividades esportivas, contribuindo para aproximar os atletas da diretoria e fortalecer a participação de todos na Capetas.',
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
                    ÁREAS
                </h1>
            </div>

        </section>



        <section class="bg-aaae-white px-6 py-16 md:py-20">

            <!-- TÍTULO -->
            <div class="mx-auto mb-12 max-w-5xl text-center">
                <h2 class="text-3xl font-extrabold uppercase tracking-wider text-wine md:text-4xl">
                    Nossas áreas
                </h2>

                <p class="mt-4 text-base text-aaae-black/70">
                    Conheça os setores que fazem a nossa Atlética acontecer.
                </p>
            </div>

            <!-- CARDS -->
            <div class="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <article v-for="(area, index) in areas" :key="area.nome"
                    class="flex aspect-square flex-col items-center justify-center rounded-lg p-7 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                    :class="index % 2 === 0
                        ? 'bg-wine text-aaae-white'
                        : 'bg-aaae-black text-white border-2 border-wine/20'">

                    <h3 class="text-xl font-extrabold uppercase tracking-wide md:text-2xl">
                        {{ area.nome }}
                    </h3>

                    <div class="my-5 h-1 w-12 rounded-full" :class="index % 2 === 0 ? 'bg-aaae-red' : 'bg-wine'"></div>

                    <p class="text-sm leading-6 md:text-base">
                        {{ area.descricao }}
                    </p>

                </article>

            </div>

        </section>

    </main>
</template>
