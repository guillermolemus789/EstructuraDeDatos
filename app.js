// app.js
import { agregarProducto, eliminarProducto, mostrarLista } from './listaCompras.js';

// --- Pruebas de la aplicación ---

// Agregamos productos
agregarProducto("Leche");
agregarProducto("Huevos");
agregarProducto("Pan");

// Intentamos agregar un duplicado
agregarProducto("leche"); // Debe mostrar advertencia de duplicado

// Mostramos la lista actual
mostrarLista();

// Eliminamos un producto
eliminarProducto("Pan");

// Intentamos eliminar un producto que no existe
eliminarProducto("Carne");

// Mostramos la lista final
mostrarLista();