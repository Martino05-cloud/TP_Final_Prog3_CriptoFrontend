<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const id = route.params.id;
const transaccion = ref(null);

onMounted(async () => {
  const res = await fetch(`https://localhost:7117/api/Transacciones/${id}`);
  transaccion.value = await res.json();
});
</script>

<template>
  <div>
    <h1>Detalle de Transacción</h1>
    <div v-if="transaccion">
      <p><strong>Cripto:</strong> {{ transaccion.criptoElegida }}</p>
      <p><strong>Acción:</strong> {{ transaccion.accion }}</p>
      <p><strong>Cantidad:</strong>
        {{ new Intl.NumberFormat("es-AR", {
          minimumFractionDigits: 0, maximumFractionDigits: 8
        }).format(transaccion.cantidadCripto) }}
      </p>
      <p><strong>ARS:</strong>
        {{ new Intl.NumberFormat("es-AR", {
          style: "currency", currency: "ARS", minimumFractionDigits: 2
        }).format(transaccion.pesosArs) }}
      </p>
      <p><strong>Fecha:</strong> {{ new Date(transaccion.date).toLocaleString() }}</p>


      <router-link :to="`/historialCliente/${transaccion.clienteId}`">Volver</router-link>
    </div>

    <div v-else>
      Cargando transacción...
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
  /* verde claro */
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
