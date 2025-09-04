<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const id = route.params.id;
const cliente = ref({
  nombre: '',
  email: '',
});
const mensajeExito = ref('');

onMounted(async () => {
  const res = await fetch(`https://localhost:7117/api/Cliente/${id}`);
  cliente.value = await res.json();

});

const guardarCambios = async () => {
  await fetch(`https://localhost:7117/api/Cliente/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente.value)
  });

  mensajeExito.value = 'Cliente reingresado correctamente.'
  router.push(`/cliente`);
};
</script>
<template>
  <div>
    <h1>Editar Cliente</h1>

    <div v-if="cliente">
      <label placeholder="Reingrese su nombre y apellido">Nombre y Apellido:</label>
      <input v-model="cliente.nombre" type="text" />

      <label placeholder="Ingrese su email">Email:</label>
      <input v-model="cliente.email" type="email" />

      <button @click="guardarCambios">Guardar</button>
      <p v-if="mensajeExito" class="success">{{ mensajeExito }}</p>

      <router-link :to="`/cliente`">Volver</router-link>
    </div>

    <div v-else>
      Cargando cliente...
    </div>
  </div>
</template>
<style scoped>
div {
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
}

button:hover {
  background-color: #66cc66;
}

.success {
  color: green;
  font-weight: bold;
  margin-top: 10px;
}

router-link {
  display: inline-block;
  margin-top: 15px;
  text-decoration: none;
  color: #007bff;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s ease;
}

router-link:hover {
  color: #0056b3;
}
</style>
