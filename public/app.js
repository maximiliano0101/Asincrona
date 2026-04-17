async function cargarProductos() {
    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = "Cargando...";

    try {
        const respuesta = await fetch('/api/productos');

        const datos = await respuesta.json();

        contenedor.innerHTML = "";

        datos.forEach(producto => {
            contenedor.innerHTML += `
                <div class="card">
                    <h3>${producto.nombre}</h3>
                    <p>Precio: $${producto.precio}</p>
                </div>
            `;
        });

    } catch (error) {
        contenedor.innerHTML = "Error al cargar productos";
    }
}