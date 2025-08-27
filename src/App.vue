<template>
  <main class="h-screen flex flex-col">
    <section class="grow grid grid-cols-12">
      <!-- !Pantalla cliente e ingredientes -->

      <div class="col-span-6 border-r-2 border-dashed flex items-end"
        style="background: url('/fondo.jpg') center/cover no-repeat;"
      >

        <img src="/cliente.png"
          alt="Persona"
          class="w-auto h-full object-cover mx-auto  shadow-lg "
        >

      </div>

      <div class="col-span-3 flex flex-col h-full max-h-screen">

        <section class="h-1/2 border-b-2 border-dashed">
          <!-- Lo ingredientes añadidos -->

          <!-- Titulo de Ingredientes -->
          <h1 class="text-center p-2 font-semibold py-4">
            Ingredientes Añadidos
          </h1>

          <section class="overflow-auto grow overflow-y-auto"
            v-if="ingredientesSeleccionados.length"
          >
            <template
              v-for="ingrediente in ingredientesSeleccionados"
              :key="ingrediente.id"
            >
              <div class="flex items-center border-b-2 border-gray-600 p-2 cursor-pointer hover:bg-gray-200"
                :class="
                  {
                    'border-t-2' : INGREDIENTES[0].id === ingrediente.id
                  }
                "
              >
                <img :src="ingrediente.url" alt="" class="w-12 h-12 object-cover rounded-full mr-4" />
                <div class="flex flex-col">
                  <span class="font-semibold">{{ ingrediente.nombre }}</span>
                </div>
              </div>
            </template>
          </section>

          <section v-else>
            <p class="text-center text-gray-500 mt-10">No hay ingredientes añadidos</p>
          </section>
          
        </section>

        <section class="h-1/2 flex flex-col">
          <!-- Lo que pidio el cliente -->
          <h1 class="text-center p-2 font-semibold py-4">
            Orden De Pizza
          </h1>

          <section class="overflow-auto grow overflow-y-auto" v-if="clienteActual">
            <template
              v-for="ingrediente in clienteActual.ingredientes"
              :key="ingrediente.id"
            >
              <div class="flex items-center border-b-2 border-gray-600 p-2 cursor-pointer hover:bg-gray-200"
                :class="
                  {
                    'border-t-2' : clienteActual.ingredientes[0].id === ingrediente.id
                  }
                "
              >
                <img :src="ingrediente.url" alt="" class="w-12 h-12 object-cover rounded-full mr-4" />
                <div class="flex flex-col">
                  <span class="font-semibold">{{ ingrediente.nombre }}</span>
                </div>
              </div>
            </template>
          </section>

        </section>

      </div>

      <div class="col-span-3 h-full max-h-screen flex flex-col border-l-2 border-dashed">
        <!-- Titulo de Ingredientes -->
        <h1 class="text-center p-2 font-semibold py-4">
          🎯 Ingredientes En La Cocina ❤
        </h1>

        <section class="overflow-auto grow overflow-y-auto">
          <template v-for="ingrediente in INGREDIENTES" :key="ingrediente.id">
            <div class="flex items-center border-b-2 border-gray-600 p-2 cursor-pointer hover:bg-gray-200"
              :class="
                {
                  'border-t-2' : INGREDIENTES[0].id === ingrediente.id
                }
              "
            >
              <img :src="ingrediente.url" alt="" class="w-12 h-12 object-cover rounded-full mr-4" />
              <div class="flex flex-col">
                <span class="font-semibold">{{ ingrediente.nombre }}</span>
              </div>
            </div>
          </template>
        </section>

        <section class="flex items-center justify-center p-4">
          <button class="cursor-pointer bg-blue-500 text-white text-xl px-4 py-5 rounded hover:bg-blue-600 w-full">Entregar Pizza</button>
        </section>

      </div>
    </section>
  </main>
</template>

<script lang="ts">
import { INGREDIENTES, type Ingrediente } from './constants';
import { crearCliente, type Cliente } from './utils';

export default {
  data(){
    return {
      INGREDIENTES,
      clientes: [] as Cliente[],
      clienteActual: null as Cliente | null,
      ingredientesSeleccionados: [] as Ingrediente[]
    }
  },

  mounted(){
    const nuevoCliente : Cliente = crearCliente({media: 10});
    this.clientes.push(nuevoCliente);
    this.clienteActual = nuevoCliente;
    console.log(this.clienteActual);
  }
};

</script>