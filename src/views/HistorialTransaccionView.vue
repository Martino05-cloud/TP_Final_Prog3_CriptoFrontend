<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

const cargando = ref(false);
const clientes = ref([]);
const clienteSeleccionado = ref('');
const transacciones = ref([]);
const error = ref('');
const mensaje = ref('');

const obtenerClientes = async () => {
  try {
    const res = await fetch('https://localhost:7117/api/Cliente');
    if (!res.ok) throw new Error('Error al obtener los clientes');
    clientes.value = await res.json();
  } catch (err) {
    console.error(err);
  }
};

const buscarTransacciones = async () => {
  if (!clienteSeleccionado.value) {
    error.value = 'Seleccioná un cliente para ver sus transacciones.';
    return;
  }

  error.value = '';
  mensaje.value = '';

  try {
    cargando.value = true;
    const res = await fetch(`https://localhost:7117/api/Transacciones/cliente/${clienteSeleccionado.value}`);
    if (!res.ok) throw new Error('Error al obtener transacciones');
    transacciones.value = await res.json();

    if (transacciones.value.length === 0) {
      mensaje.value = 'Este cliente no tiene transacciones registradas.';
    }
  } catch (err) {
    console.error(err);
    error.value = 'No se pudieron obtener las transacciones.';
  } finally {
    cargando.value = false;
  }
};

const verTransaccion = (transaccion) => {
  router.push({ name: 'VerTransaccion', params: { id: transaccion.id } });
};

const editarTransaccion = (transaccion) => {
  router.push({ name: 'EditarTransaccion', params: { id: transaccion.id } });
};

const eliminarTransaccion = async (id) => {
  const confirmado = confirm('¿Estás seguro de que querés eliminar esta transacción?');
  if (!confirmado) return;

  try {
    const res = await fetch(`https://localhost:7117/api/Transacciones/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error('No se pudo eliminar la transacción.');

    await buscarTransacciones();
  } catch (err) {
    console.error(err);
    error.value = 'Error al eliminar la transacción.';
  }
};

onMounted(async () => {
  await obtenerClientes();

  const clienteIdDesdeRuta = route.params.clienteId;
  if (clienteIdDesdeRuta) {
    clienteSeleccionado.value = clienteIdDesdeRuta;
    await buscarTransacciones();
  }
});
</script>

<template>
  <div class="container">
    <h1>Movimientos de Criptomonedas</h1>

    <form class="filtros" @submit.prevent="buscarTransacciones">
      <label>Cliente:</label>
      <select v-model="clienteSeleccionado">
        <option disabled value="">Seleccioná un cliente</option>
        <option v-for="cliente in clientes" :key="cliente.id" :value="cliente.id">
          {{ cliente.nombre }}
        </option>
      </select>

      <button type="submit" :disabled="cargando">
        {{ cargando ? 'Cargando...' : 'Buscar movimientos' }}
      </button>
    </form>

    <div v-if="cargando" class="cargando">Cargando...</div>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>

    <table v-if="transacciones.length">
      <thead>
        <tr>
          <th>Criptomoneda</th>
          <th>Acción</th>
          <th>Cantidad</th>
          <th>ARS</th>
          <th>Fecha</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in transacciones" :key="t.id">
          <td>
            {{ t.criptoElegida }}
          </td>
          <td>
            {{ t.accion }}
          </td>
          <td>
            {{ new Intl.NumberFormat("es-AR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 8
            }).format(t.cantidadCripto) }}
          </td>
          <td>
            {{ new Intl.NumberFormat("es-AR", {
              style: "currency", currency: "ARS", minimumFractionDigits: 2
            }).format(t.pesosArs) }}
          </td>
          <td>
            {{ new Date(t.date).toLocaleString() }}
          </td>
          <td>
            <button @click="verTransaccion(t)" class="btnVer">Ver</button>
            <button @click="editarTransaccion(t)" class="btnEditar">Editar</button>
            <button @click="eliminarTransaccion(t.id)" class="btnEliminar">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
  background-color: #007bff;
  color: white;
}

button:hover {
  background-color: #0056b3;
  opacity: 0.95;
}

.btnVer {
  background-color: #17a2b8;
  color: white;
}

.btnEditar {
  background-color: #ffc107;
  color: black;
}

.btnEliminar {
  background-color: #dc3545;
  color: white;
}

.container {
  max-width: 1000px;
  margin: auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #222;
}

.filtros {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  background: #f8f9fa;
  padding: 10px;
  border-radius: 8px;
}

.filtros label {
  font-weight: bold;
}

select {
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

button:hover {
  opacity: 0.85;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
  background-color: white;
  border-radius: 6px;
  overflow: hidden;
}

th {
  background-color: #343a40;
  color: white;
  padding: 12px;
  text-transform: uppercase;
  font-size: 14px;
}

td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

tr:nth-child(even) {
  background-color: #f8f9fa;
}

tr:hover {
  background-color: #e9ecef;
}

.cargando {
  color: orange;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
}

.error {
  color: red;
  font-weight: bold;
}

.Cargando {
  color: orange;
}

.mensaje {
  color: blue;
  font-weight: bold;
}

.router-button {
  text-decoration: none;
  background-color: #28a745;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  transition: background-color 0.3s;
}

.router-button:hover {
  background-color: #218838;
}

@media (max-width: 768px) {
  .filtros {
    flex-direction: column;
    align-items: flex-start;
  }

  table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }

  th,
  td {
    font-size: 13px;
    padding: 8px;
  }
}
</style>
