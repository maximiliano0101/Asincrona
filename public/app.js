let productosGlobal = [];

async function cargarProductos() {

    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = `<div class="loader"></div>`;

    try {
        const respuesta = await fetch('/api/productos');

        const datos = await respuesta.json();

        productosGlobal = datos;

        mostrarProductos(datos);

    } catch (error) {
        contenedor.innerHTML = "Error al cargar productos";
    }
}

function mostrarProductos(lista) {

    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = "";

    lista.forEach(producto => {
        contenedor.innerHTML += `
            <div class="card">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>
            </div>
        `;
    });

    if(lista.length === 0){
        contenedor.innerHTML = "<p>No se encontraron productos</p>";
    }
}

document.getElementById("buscador").addEventListener("input", function(){

    const texto = this.value.toLowerCase();

    const filtrados = productosGlobal.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
});