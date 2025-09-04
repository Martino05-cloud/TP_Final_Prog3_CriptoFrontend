<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const id = route.params.id;
const   cliente = ref(null);

onMounted(async () => {
  const res = await fetch(`https://localhost:7117/api/Cliente/${id}`);
  cliente.value = await res.json();
});
</script>

<template>
  <div>
    <h1>Detalle del Cliente</h1>
    <div v-if="cliente">
      <p><strong>Nombre:</strong> {{ cliente.nombre }}</p>
      <p><strong>Email:</strong> {{ cliente.email }}</p>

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
  padding: 20px;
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

p {
  font-size: 16px;
  margin: 10px 0;
}

strong {
  text-decoration: underline;
  font-weight: bold;
  margin-right: 6px;
}

router-link {
  display: inline-block;
  margin-top: 30px;
  padding: 10px 25px;
  background-color: #90ee90;
  color: #000;
  text-decoration: none;
  font-weight: bold;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

router-link:hover {
  background-color: #66cc66;
}
</style>
