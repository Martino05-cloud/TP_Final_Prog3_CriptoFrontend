<script setup>

</script><script setup>

</script>

<template>
  <h1 class="titulo-principal">
    Bienvenido a la app de compra y venta de criptomonedas
  </h1>
  <h2 class="texto-info">

    Nuestra aplicación te permite registrar clientes, realizar compras y ventas de criptomonedas, consultar tu historial de movimientos, ver tus finanzas
    y donde es mejor comprar o vender criptos.
    <br><br>
    <strong>¿Qué son las criptomonedas?</strong>
    Son monedas digitales que utilizan tecnología blockchain para asegurar transacciones y controlar la creación de nuevas unidades. Ejemplos: Bitcoin, Ethereum, USDT.
    <br><br>
    <strong>¿Qué es un exchange de criptomonedas?</strong>
    Los exchanges son mercados digitales donde puedes comprar, vender o intercambiar criptomonedas de forma rápida y segura.
    <br><br>
    <strong>¿Cómo las compro?</strong>
    Regístrate, selecciona la criptomoneda deseada, el monto y confirma la operación.
    <br><br>
    <strong>¿Cómo las vendo?</strong>
    A través del mismo exchange, ingresando la cantidad que deseas vender y recibiendo el pago en pesos argentinos.
  </h2>
  <div class="container">
    <h2>
      ¿Qué desea realizar?
    </h2>
    <div class="caja">
      <router-link class="boton" to="/cliente">REGISTRAR Cliente</router-link>
      <router-link class="boton" to="/compra-venta">REGISTRAR Compra</router-link>
      <router-link class="boton" to="/compra-venta">REGISTRAR Venta</router-link>
      <router-link class="boton" to="/historialCliente">HISTORIAL de movimientos</router-link>
      <router-link class="boton" to="/analisisFinanciero">ANÁLISIS  financiero</router-link>
    </div>
  </div>
</template>

<style scoped>
.titulo-principal {
  margin-top: 10px;
  font-size: 2.3rem;
  text-align: center;
  color:black;
}
strong{
  font-size:1.3rem;
  text-decoration: underline;
  color: #000;
}
.texto-info {
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 900px;
  margin: 20px auto;
  text-align: justify;
  color: rgb(47, 42, 42)
}

.container {
  text-align: center;
  margin-top: 20px;
}
h2{
  color: #000;
}

.caja {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
  max-width: 100%;
  margin: 0 auto;
  padding-bottom: 5%;
}

.boton {
  display: block;
  padding: 12px 20px;
  background-color: #90ee90;
  color: #000;
  font-weight: bold;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.boton:hover {
  background-color: #66cc66; 
}
</style>

