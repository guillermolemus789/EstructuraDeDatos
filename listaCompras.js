// listaCompras.js

// 1. Crea un arreglo vacío llamado listaDeCompras
const listaDeCompras = [];

// 2. Función para agregar un nuevo producto (evitando duplicados)
export const agregarProducto = (producto) => {
    // Convertimos a minúsculas para evitar que "Manzana" y "manzana" se registren doble
    const productoNormalizado = producto.trim().toLowerCase();

    // 5. Asegúrate de que no haya productos duplicados
    if (!listaDeCompras.includes(productoNormalizado)) {
        listaDeCompras.push(productoNormalizado);
        console.log(`✅ Agregado: ${productoNormalizado}`);
    } else {
        console.log(`⚠️ El producto "${productoNormalizado}" ya está en la lista.`);
    }
};

// 3. Función para eliminar un producto de la lista
export const eliminarProducto = (producto) => {
    const productoNormalizado = producto.trim().toLowerCase();
    const indice = listaDeCompras.indexOf(productoNormalizado);

    // Si el índice es diferente de -1, significa que el producto sí existe
    if (indice !== -1) {
        listaDeCompras.splice(indice, 1); // Elimina 1 elemento en la posición encontrada
        console.log(`🗑️ Eliminado: ${productoNormalizado}`);
    } else {
        console.log(`❌ No se encontró "${productoNormalizado}" para eliminar.`);
    }
};

// 4. Función para imprimir todos los productos
export const mostrarLista = () => {
    console.log("\n=== 🛒 Tu Lista de Compras ===");
    
    if (listaDeCompras.length === 0) {
        console.log("La lista está vacía.");
    } else {
        listaDeCompras.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
    console.log("==============================\n");
};