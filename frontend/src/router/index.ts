import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import SobreView from '../pages/SobreView.vue'
import GestoView from '../pages/GestaoView.vue'
import AreasView from '../pages/AreasView.vue'
import OrganogramaView from '../pages/OrganogramaView.vue'
import EsportivoView from '../pages/EsportivoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/sobre',
      name: 'sobre-nós',
      component: SobreView,
    },
    {
      path: '/gestao',
      name: 'gestão',
      component: GestoView,
    },
    {
      path: '/areas',
      name: 'áreas',
      component: AreasView,
    },
    {
      path: '/organograma',
      name: 'organograma',
      component: OrganogramaView,
    },
    {
      path: '/esportivo',
      name: 'esportivo',
      component: EsportivoView,
    },
  ],
})

export default router
