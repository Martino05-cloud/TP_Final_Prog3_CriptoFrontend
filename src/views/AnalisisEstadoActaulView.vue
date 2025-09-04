<script setup>
import { ref, onMounted } from 'vue';

const clientes = ref([]);
const clienteSeleccionado = ref('');
const analisis = ref(null);
const error = ref('');
const mensaje = ref('');
const cargando = ref(false);
async function ObtenerClientes() {
  try {
    const res = await fetch('https://localhost:7117/api/Cliente');
    clientes.value = await res.json();
  } catch {
    return
  }
}

async function obtenerAnalisis() {
  if (!clienteSeleccionado.value) {
    error.value = 'Seleccioná un cliente para ver el análisis financiero.';
    analisis.value = null;
    mensaje.value = '';
    return;
  }

  error.value = '';
  mensaje.value = '';
  analisis.value = null;

  try {
    cargando.value = true;
    const res = await fetch(`https://localhost:7117/api/Transacciones/analisis/${clienteSeleccionado.value}`);
    const data = await res.json();

    if (!data || !data.criptos || data.criptos.length === 0) {
      mensaje.value = 'Este cliente no tiene criptomonedas en su análisis financiero.';
      analisis.value = null;
    } else {
      analisis.value = {
        Criptos: data.criptos,
        TotalArs: data.totalArs
      };
      mensaje.value = '';
    }
  } catch {
    error.value = 'Error al obtener análisis';
  } finally {
    cargando.value = false;
  }
}

onMounted(ObtenerClientes);
</script>

<template>
  <div class="container">
    <h1>Análisis Financiero Actual</h1>

    <form class="filtros" @submit.prevent="obtenerAnalisis">
      <label>Cliente:</label>
      <select v-model="clienteSeleccionado">
        <option disabled value="">Seleccioná un cliente</option>
        <option v-for="cliente in clientes" :key="cliente.id" :value="cliente.id">
          {{ cliente.nombre }}
        </option>
      </select>

      <button type="submit" :disabled="cargando">
        {{ cargando ? 'Cargando...' : 'Buscar analisis' }}
      </button>
    </form>

    <div v-if="cargando" class="cargando">Cargando...</div>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>

    <table v-if="analisis && analisis.Criptos.length > 0">
      <thead>
        <tr>
          <th>Criptomoneda</th>
          <th>Cantidad</th>
          <th>Valor (ARS)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in analisis.Criptos" :key="c.criptoElegida">
          <td>
            {{ c.criptoElegida }}
          </td>
          <td>
            {{ Number(c.cantidadCripto).toLocaleString('es-AR', {
              minimumFractionDigits: 2, maximumFractionDigits: 8
            }) }}
          </td>
          <td>
            {{ (c.pesosArs ?? 0).toLocaleString('es-AR', { style: 'currency', currency: 'ARS' }) }}
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="2"><strong>Total</strong></td>
          <td>
            <strong>
              {{ (analisis.TotalArs ?? 0).toLocaleString('es-AR', { style: 'currency', currency: 'ARS' })
              }}
            </strong>
          </td>
        </tr>
      </tfoot>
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

tfoot {
  background-color: #e0e0e0;
  font-weight: bold;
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

.mensaje {
  color: blue;
  font-weight: bold;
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
