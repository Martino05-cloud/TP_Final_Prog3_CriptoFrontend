<script>
    export default {
      name: 'NavbarVue'
    }
</script>

<template>
  <nav class="navbar">
    <div class="navbar-logo">
      <h1>CriptoApp</h1>
    </div>
    <ul class="navbar-links">
      <li><router-link to="/">Inicio</router-link></li>
      <li><router-link to="/cliente">Clientes</router-link></li>
      <li><router-link to="/compra-venta">Compra/Venta</router-link></li>
      <li><router-link to="/historialCliente">Historial de Compras/Ventas</router-link></li>
      <li><router-link to="/analisisFinanciero">Análisis de Clientes</router-link></li>
      <li><router-link to="/MejorExchange">Mejor Exchange</router-link></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background-color: #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  color: white;
  z-index: 1000;
}

.navbar-logo h1 {
  font-size: 1.5rem;
  color: #fff;
  margin: 0;
}

.navbar-links {
  list-style: none;
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0 1rem;
  margin: 0;
}

.navbar-links li {
  font-size: 1rem;
}

.navbar-links a {
  color: #fff;
  text-decoration: none;
  transition: color 0.3s ease;
}

.navbar-links a:hover {
  color: #1abc9c;
}
</style>
