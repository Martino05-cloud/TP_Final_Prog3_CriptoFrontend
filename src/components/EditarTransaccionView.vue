<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const id = route.params.id;

const transaccion = ref({
  criptoElegida: '',
  accion: '',
  cantidadCripto: 0,
  date: ''
});

const mensajeExito = ref('');
const error = ref('');

onMounted(async () => {
  try {
    const res = await fetch(`https://localhost:7117/api/Transacciones/${id}`);
    if (!res.ok) throw new Error('No se pudo cargar la transacción');
    const data = await res.json();

    transaccion.value = data;
  } catch (err) {
    console.error(err);
    error.value = 'Error al cargar la transacción';
  }
});

const guardarCambios = async () => {
  try {
    if (!transaccion.value.criptoElegida || !transaccion.value.accion || transaccion.value.cantidadCripto <= 0) {
      error.value = 'Por favor, complete todos los campos correctamente';
      return;
    }

    const res = await fetch(`https://localhost:7117/api/Transacciones/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(transaccion.value)
    });

    if (!res.ok) throw new Error('Error al guardar los cambios');

    mensajeExito.value = 'Transacción actualizada correctamente';
    error.value = '';

    router.push({ name: 'HistorialCliente', params: { clienteId: transaccion.value.clienteId } });

  } catch (err) {
    console.error(err);
    error.value = 'No se pudo actualizar la transacción';
  }
};
</script>

<template>
  <div class="form-container">
    <h1>Editar Transacción</h1>

    <div v-if="error" class="error">{{ error }}</div>

    <div v-else>
      <label>Criptomoneda:</label>
      <select v-model="transaccion.criptoElegida">
        <option disabled value="">Seleccione una criptomoneda</option>
        <option value="btc">BTC (Bitcoin)</option>
        <option value="usdt">USDT (Tether)</option>
        <option value="eth">ETH (Ethereum)</option>
        <option value="sol">SOL (Solana)</option>
        <option value="xrp">XRP (XRP)</option>
      </select>

      <label>Acción:</label>
      <select v-model="transaccion.accion">
        <option disabled value="">Seleccione una acción</option>
        <option value="compra">Compra</option>
        <option value="venta">Venta</option>
      </select>

      <label>Cantidad:</label>
      <input v-model.number="transaccion.cantidadCripto" type="number" min="0" />

      <label>Fecha y hora:</label>
      <input v-model="transaccion.date" type="datetime-local" :max="new Date().toISOString().slice(0, 16)" />

      <button @click="guardarCambios">Guardar</button>

      <p v-if="mensajeExito" class="success">{{ mensajeExito }}</p>

      <router-link id="Cancelar" :to="`/historialCliente/${transaccion.clienteId}`">Cancelar</router-link>
    </div>
  </div>
</template>

<style scoped>
#Cancelar {
  font-size: 19px;
}

.form-container {
  max-width: 600px;
  margin: 30px auto;
  padding: 25px;
  font-family: Arial, sans-serif;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 25px;
  color: #222;
}

label {
  display: block;
  margin-top: 15px;
  margin-bottom: 6px;
  font-weight: bold;
  font-size: 16px;
}

select,
input[type="number"],
input[type="datetime-local"] {
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  border-radius: 6px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}

select:focus,
input[type="number"]:focus,
input[type="datetime-local"]:focus {
  border-color: #66cc66;
}

button {
  margin-top: 25px;
  padding: 12px;
  width: 100%;
  background-color: #90ee90;
  border: none;
  border-radius: 8px;
  color: #000;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-size: 15px;
}

button:hover {
  background-color: #66cc66;
}

.success {
  color: green;
  font-weight: bold;
  margin-top: 10px;
  font-size: 20px;
}

.error {
  color: red;
  font-weight: bold;
  margin-bottom: 15px;
}

router-link {
  display: inline-block;
  margin-top: 15px;
  text-decoration: none;
  color: #007bff;
  font-weight: 600;
}

router-link:hover {
  color: #0056b3;
}
</style>
