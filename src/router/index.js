import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ClienteView from '../views/ClienteView.vue'
import CompraView from '../views/CompraVentaView.vue'
import HistorialView from '../views/HistorialTransaccionView.vue'
import VerTransaccionView from '../components/VerTransaccionView.vue'
import EditarTransaccionView from '../components/EditarTransaccionView.vue'
import VerClienteView from '../components/VerClienteView.vue'
import EditarClienteView from '../components/EditarClienteView.vue'
import AnalisisEstadoActaulView from '../views/AnalisisEstadoActaulView.vue'
import MejorExchangeView from '../views/MejorExchangeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/cliente',
      name: 'Cliente',
      component: ClienteView,
    },
    {
      path: '/compra-venta',
      name: 'CompraVenta',
      component: CompraView,
    },
    {
      path: '/historialCliente/:clienteId?',
      name: 'HistorialCliente',
      component: HistorialView,
    },
    {
      path: '/ver-transaccion/:id',
      name: 'VerTransaccion',
      component: VerTransaccionView,
    },
    {
      path: '/editar-transaccion/:id',
      name: 'EditarTransaccion',
      component: EditarTransaccionView,
    },
    {
      path: '/ver-cliente/:id',
      name: 'VerCliente',
      component: VerClienteView,
    },
    {
      path: '/editar-cliente/:id',
      name: 'EditarCliente',
      component: EditarClienteView,
    },
    {
      path: '/analisisFinanciero',
      name: 'AnalisisFinanciero',
      component: AnalisisEstadoActaulView,
    },
    {
      path: '/MejorExchange',
      name: 'MejorExchange',
      component: MejorExchangeView,
    },
  ],
})

export default router
