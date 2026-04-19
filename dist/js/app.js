import { Negociacion } from "./models/negociacion.js";

const negociacion = new Negociacion(new Date(), 10, 100);
negociacion.#cantidad = 20; // Error: Cannot assign to read only property 'cantidad' of object '#<Negociacion>'  
console.log(negociacion);
