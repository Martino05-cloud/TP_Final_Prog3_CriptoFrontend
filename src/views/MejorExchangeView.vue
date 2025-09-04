<script setup>
import { ref } from 'vue'

const cripto = ref('btc')
const accion = ref('comprar')
const resultado = ref(null)
const cargando = ref(false)

const buscarMejorExchange = async () => {
  cargando.value = true
  resultado.value = null

  try {
    const res = await fetch(`https://criptoya.com/api/${cripto.value}/ars/1`)
    const data = await res.json()

    let mejorExchange = null
    let mejorPrecio = accion.value === 'comprar' ? Infinity : -Infinity

    for (const [exchange, valores] of Object.entries(data)) {
      if (accion.value === 'comprar' && valores.ask > 0 && valores.ask < mejorPrecio) {
        mejorPrecio = valores.ask
        mejorExchange = exchange
      }
      if (accion.value === 'vender' && valores.bid > 0 && valores.bid > mejorPrecio) {
        mejorPrecio = valores.bid
        mejorExchange = exchange
      }
    }

    resultado.value = { exchange: mejorExchange, precio: mejorPrecio }
  } catch (err) {
    resultado.value = { exchange: null, precio: null }
    console.error('Error buscando exchanges:', err)
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <div>
    <select v-model="cripto">
      <option disabled value="">Selecciona una criptomoneda</option>
      <option value="btc">BTC (Bitcoin)</option>
      <option value="usdt">USDT (Tether)</option>
      <option value="eth">ETH (Ethereum)</option>
      <option value="sol">SOL (Solana)</option>
      <option value="xrp">XRP (Xrp)</option>
    </select>

    <select v-model="accion">
      <option value="comprar">Comprar</option>
      <option value="vender">Vender</option>
    </select>

    <button @click="buscarMejorExchange" :disabled="cargando">
      {{ cargando ? 'Buscando...' : 'Buscar' }}
    </button>

    <div v-if="cargando" class="cargando">Cargando...</div>

    <div v-if="resultado && resultado.exchange">
      <p>CONVIENE {{ accion }} en: <b>{{ resultado.exchange }}</b></p>
      <p>
        PRECIO:
        {{ new Intl.NumberFormat("es-AR", {
          style: "currency",
          currency: "ARS",
          minimumFractionDigits: 2
        }).format(resultado.precio) }} {{ cripto }}
      </p>
    </div>
    <div v-else-if="resultado && !resultado.exchange">
      <p style="color:red;">No se encontraron exchanges disponibles.</p>
    </div>
  </div>
</template>
<style scoped>
div {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

select {
  width: 48%;
  padding: 10px;
  margin-bottom: 15px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.cargando {
  color: orange;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
}

button {
  width: 100%;
  padding: 12px;
  margin-bottom: 20px;
  border: none;
  border-radius: 6px;
  background-color: #007bff;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #0056b3;
}

p {
  font-size: 16px;
  margin: 8px 0;
}

b {
  color: #007bff;
}

@media (max-width: 480px) {
  select {
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>
