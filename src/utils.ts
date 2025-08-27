/*

1. Parametrizar el tiempo de llegada bajo un rango o un promedio.
2. Generar el tiempo aleatorio de llegada de un nuevo cliente
3. Cuando llegue el cliente, vamos a generar aleatoriamente los ingredientes que va a pedir el cliente
4. El tiempo que tardemos en darle la pizza al cliente sera el tiempo de servicio.
5. Generar al final un reporte de los clientes desde que horas llegaron, a que horas se atendio, cuanto tiempo espero y cuanto duro en dar la pizza.

*/

import { INGREDIENTES, type Ingrediente } from "./constants";

function generarNumeroAleatorio(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generarIngredientes(){

  const totalIngredientes = INGREDIENTES.length;
  const numeroIngredientes = generarNumeroAleatorio(1, totalIngredientes);

  const ingredientesSeleccionados: Ingrediente[] = [];

  while (ingredientesSeleccionados.length < numeroIngredientes) {
    const indiceAleatorio = generarNumeroAleatorio(0, totalIngredientes - 1);
    const ingrediente = INGREDIENTES[indiceAleatorio];

    if (!ingredientesSeleccionados.includes(ingrediente)) {
      ingredientesSeleccionados.push(ingrediente);
    }
  }

  return ingredientesSeleccionados;
}

interface TiempoDeLlegada {
  media?: number; // Segundos
  rango?: {
    min: number;
    max: number;
  }
}

function redondeo(valor: number, decimales: number): number {
  const factor = Math.pow(10, decimales);
  return Math.round(valor * factor) / factor;
}

export function generarTiempoDeLlegada(data: TiempoDeLlegada){

  if(data?.media){
    const tiempo = -data.media * Math.log(Math.random());
    return redondeo(tiempo, 1);
  }

  if(data?.rango){
    const tiempo = data.rango.min + (data.rango.max - data.rango.min) * Math.random();
    return redondeo(Math.round(tiempo), 1);
  }

  throw new Error("Debe proporcionar una media o un rango para generar el tiempo de llegada")
}

export interface Cliente {
  segundosDeLlegada: number;
  ingredientes: Ingrediente[];
  segundosEnEspera?: number; // Minutos
  segundosEnSerAtendido?: Date;
  segundosDeServicio?: number; // Minutos
}

export function crearCliente(data: TiempoDeLlegada): Cliente {
  return {
    segundosDeLlegada: generarTiempoDeLlegada(data),
    ingredientes: generarIngredientes(),
  }
}
