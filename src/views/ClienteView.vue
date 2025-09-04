<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const clientes = ref([]);
const nombre = ref('');
const email = ref('');

const cargando = ref(false);

const mensajeExito = ref('');
const errorNombre = ref('');
const errorEmail = ref('');

async function CargarClientes() {
  try {
    const respuesta = await fetch('https://localhost:7117/api/Cliente');
    if (!respuesta.ok) throw new Error('Error al obtener los clientes');
    clientes.value = await respuesta.json();
  } catch (err) {
    console.error(err);
  }
}

async function guardarCliente() {
  errorNombre.value = ''
  errorEmail.value = ''
  mensajeExito.value = ''

  const nombreTrim = nombre.value.trim()
  const emailTrim = email.value.trim()
  const emailRegex = /^\S+@\S+\.\S+$/

  if (!nombreTrim) {
    errorNombre.value = 'El nombre es obligatorio.'
    return
  }
  if (!emailTrim) {
    errorEmail.value = 'El email es obligatorio.'
    return
  } else if (!emailRegex.test(emailTrim)) {
    errorEmail.value = 'Formato de email inválido.'
    return
  }

  const nuevoCliente = {
    Nombre: nombreTrim,
    Email: emailTrim
  }

  try {
    cargando.value = true;
    const respuesta = await fetch('https://localhost:7117/api/Cliente', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoCliente)
    })

    if (respuesta.ok) {
      mensajeExito.value = 'Cliente guardado correctamente.'
      nombre.value = ''
      email.value = ''
      await CargarClientes();
    } else {
      console.error('Error en la respuesta:', await respuesta.text())
    }

  } catch (error) {
    console.error('Error en fetch:', error)
  } finally {
    cargando.value = false; 
  }

  setTimeout(() => {
    mensajeExito.value = ''
  }, 3000)
}

const verCliente = (cliente) => {
  router.push({ name: 'VerCliente', params: { id: cliente.id } });
}

const editarCliente = (cliente) => {
  router.push({ name: 'EditarCliente', params: { id: cliente.id } });
}

const eliminarCliente = async (id) => {
  const confirmado = confirm('¿Estás seguro de que querés eliminar este cliente?');
  if (!confirmado) return;

  try {
    const respuesta = await fetch(`https://localhost:7117/api/Cliente/${id}`, {
      method: 'DELETE'
    });

    if (!respuesta.ok) throw new Error('Error al eliminar el cliente');

    clientes.value = clientes.value.filter(c => c.id !== id);
  } catch (error) {
    console.error('Error al eliminar:', error);
    alert('No se pudo eliminar el cliente.');
  }
}

onMounted(() => {
  CargarClientes();
});
</script>

<template>
  <div class="form-container">
    <h1>Alta de Cliente</h1>

    <form @submit.prevent="guardarCliente">
      <div class="form-group">
        <label placeholder="Ingrese su nombre y apellido">Nombre y Apellido:</label>
        <input v-model="nombre" type="text" />
        <span v-if="errorNombre" class="error">{{ errorNombre }}</span>
      </div>

      <div class="form-group">
        <label placeholder="Ingrese su email">Email:</label>
        <input v-model="email" type="email" />
        <span v-if="errorEmail" class="error">{{ errorEmail }}</span>
      </div>

      <button type="submit" :disabled="cargando">
        {{ cargando ? 'Guardando...' : 'Guardar Cliente' }}
      </button>

      <p v-if="mensajeExito" class="success">{{ mensajeExito }}</p>
    </form>

    <div v-if="cargando" class="cargando">Cargando...</div>

    <h2>Clientes Registrados:</h2>

    <table v-if="clientes.length" class="tabla-clientes">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cliente in clientes" :key="cliente.id">
          <td>{{ cliente.nombre }}</td>
          <td>{{ cliente.email }}</td>
          <td>
            <button @click="verCliente(cliente)" class="btn-ver">Ver</button>
            <button @click="editarCliente(cliente)" class="btn-editar">Editar</button>
            <button @click="eliminarCliente(cliente.id)" class="btn-eliminar">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="error" class="error">{{ error }}</p>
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

input {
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
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 6px;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #0056b3;
}

.cargando {
  color: orange;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
}

.success {
  color: green;
  font-weight: bold;
  margin-top: 10px;
}

.tabla-clientes {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background: white;
  border-radius: 6px;
  overflow: hidden;
}

.error {
  color: red;
  font-weight: bold;
}

.tabla-clientes th {
  background-color: #343a40;
  color: white;
  padding: 12px;
  text-align: left;
}

.tabla-clientes td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.tabla-clientes tr:nth-child(even) {
  background-color: #f8f9fa;
}

.tabla-clientes tr:hover {
  background-color: #e9ecef;
}

.tabla-clientes button {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.btn-ver {
  background-color: #17a2b8;
  color: white;
}

.btn-editar {
  background-color: #ffc107;
  color: black;
}

.btn-eliminar {
  background-color: #dc3545;
  color: white;
}

.btn-ver:hover {
  background-color: #138496;
}

.btn-editar:hover {
  background-color: #e0a800;
}

.btn-eliminar:hover {
  background-color: #c82333;
}

@media (max-width: 768px) {
  .form-container {
    padding: 15px;
  }

  .tabla-clientes {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }

  .tabla-clientes th,
  .tabla-clientes td {
    font-size: 13px;
    padding: 8px;
  }
}
</style>
