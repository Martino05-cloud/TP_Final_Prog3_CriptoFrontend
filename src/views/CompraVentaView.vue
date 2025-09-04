<script setup>
import { ref, onMounted } from 'vue';

const clientes = ref([]);
const clienteSeleccionado = ref('');
const criptoElegida = ref('');
const cantidadCripto = ref('');
const fecha = ref('');
const accion = ref('');

const cargando = ref(false);

const mensajeExito = ref('');
const mensajeError = ref('');
const errorCliente = ref('');
const errorCripto = ref('');
const errorCantidad = ref('');
const errorFecha = ref('');
const errorAccion = ref('');

const obtenerClientes = async () => {
  try {
    const res = await fetch('https://localhost:7117/api/Cliente');
    if (!res.ok) throw new Error('Error al obtener clientes');
    clientes.value = await res.json();
  } catch (err) {
    console.error('Error al obtener clientes', err);
  }
};

onMounted(() => {
  obtenerClientes();
});

const guardarTransaccion = async () => {

  errorCliente.value = '';
  errorCripto.value = '';
  errorCantidad.value = '';
  errorFecha.value = '';
  errorAccion.value = '';
  mensajeExito.value = '';

  const fechaIngresada = new Date(fecha.value);
  const hoy = new Date();

  if (!clienteSeleccionado.value) {
    errorCliente.value = 'Seleccioná un cliente.';
    return;
  }

  if (!criptoElegida.value) {
    errorCripto.value = 'Seleccioná una criptomoneda.';
    return;
  }

  if (!accion.value) {
    errorAccion.value = 'Seleccioná una acción.';
    return;
  }

  const cantidad = parseFloat(cantidadCripto.value);
  if (!cantidadCripto.value || isNaN(cantidad) || cantidad <= 0) {
    errorCantidad.value = 'Ingresá una cantidad válida mayor a 0.';
    return;
  }

  if (!fecha.value || fechaIngresada > hoy) {
    errorFecha.value = "La fecha es obligatoria y no puede ser futura";
    return;
  }

  const transaccion = {
    criptoElegida: criptoElegida.value,
    Accion: accion.value,
    ClienteId: parseInt(clienteSeleccionado.value),
    cantidadCripto: cantidad,
    Date: fecha.value
  };

  try {
    cargando.value = true;
    const res = await fetch('https://localhost:7117/api/Transacciones', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(transaccion)
    });

    if (!res.ok) {
      const errorJson = await res.json();
      mensajeError.value = errorJson.mensaje || 'Error al guardar transacción';
      return;
    }

    mensajeExito.value = 'Transacción registrada correctamente.';
    mensajeError.value = '';

    clienteSeleccionado.value = '';
    criptoElegida.value = '';
    cantidadCripto.value = '';
    fecha.value = '';
    accion.value = '';

    setTimeout(() => mensajeExito.value = '', 3000);

  } catch (err) {
    mensajeError.value = 'Error en la solicitud. Ver consola.';
    console.error('Error en la solicitud:', err);
  }finally {
    cargando.value = false;
  }
};
</script>

<template>
  <div class="form-container">
    <h1>Registrar Compra/Venta</h1>

    <form @submit.prevent="guardarTransaccion">

      <div class="form-group">
        <label>Cliente:</label>
        <select v-model="clienteSeleccionado">
          <option disabled value="">Selecciona un cliente</option>
          <option v-for="cliente in clientes" :key="cliente.id" :value="cliente.id">
            {{ cliente.nombre }}
          </option>
        </select>
        <span v-if="errorCliente" class="error">{{ errorCliente }}</span>
      </div>

      <div class="form-group">
        <label>Criptomoneda:</label>
        <select v-model="criptoElegida">
          <option disabled value="">Selecciona una criptomoneda</option>
          <option value="btc">BTC (Bitcoin)</option>
          <option value="usdt">USDT (Tether)</option>
          <option value="eth">ETH (Ethereum)</option>
          <option value="sol">SOL (Solana)</option>
          <option value="xrp">XRP (Xrp)</option>
        </select>
        <span v-if="errorCripto" class="error">{{ errorCripto }}</span>
      </div>

      <div class="form-group">
        <label>Acción:</label>
        <select v-model="accion">
          <option value="compra">Compra</option>
          <option value="venta">Venta</option>
        </select>
        <span v-if="errorAccion" class="error">{{ errorAccion }}</span>
      </div>

      <div class="form-group">
        <label>Cantidad:</label>
        <input v-model="cantidadCripto" type="number" step="any" />
        <span v-if="errorCantidad" class="error">{{ errorCantidad }}</span>
      </div>

      <div class="form-group">
        <label>Fecha y hora:</label>
        <input v-model="fecha" type="datetime-local" />
        <span v-if="errorFecha" class="error">{{ errorFecha }}</span>
      </div>

      <button type="submit" :disabled="cargando">
        {{ cargando ? 'Guardando...' : 'Guardar Transaccion' }}
      </button>
      <div v-if="cargando" class="cargando">Cargando...</div>

      <p v-if="mensajeExito" class="success">{{ mensajeExito }}</p>
      <p v-if="mensajeError" class="error">{{ mensajeError }}</p>

    </form>

  </div>

</template>

<style scoped>
.form-container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #222;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

input,
select {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  box-sizing: border-box;
  font-size: 14px;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #0069d9;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 6px;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #004a9f;
}

.cargando {
  color: orange;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
}

.error {
  color: red;
  font-size: 0.9em;
}

.success {
  color: green;
  font-weight: bold;
  margin-top: 10px;
}


@media (max-width: 768px) {
  .form-container {
    padding: 15px;
  }
}
</style>
