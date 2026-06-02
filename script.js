import { traerUsuarios,buscarUsuarios } from "./busquedaUsuarios.js";

const busquedas = document.getElementById("busqueda");
const containerBusquedas = document.getElementById("containerBusquedas");

traerUsuarios();

busquedas.addEventListener("input", () => {
    buscarUsuarios(busquedas.value);
});