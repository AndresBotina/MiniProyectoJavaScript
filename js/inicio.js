const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

// Obtener usuario activo
const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

// Verificar sesión
if (!usuario) {
    window.location.href = "index.html";

} else {
    bienvenida.textContent = usuario.nombre;

}

// Cerrar sesión
cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";

});

// REGISTRO DE PRODUCTOS

const formProductos = document.querySelector('form[name="formProductos"]');
const registros = document.querySelector(".registros");

// Mostrar los productos guardados
function mostrarProductos() {

    const productos = JSON.parse(localStorage.getItem("productos")) || [];

    registros.innerHTML = "";

    for (const producto of productos) {
        registros.innerHTML += `
            <div class="producto">
                <h3>${producto.nombre}</h3>
                <p>Código: ${producto.codigo}</p>
                <p>Categoría: ${producto.categoria}</p>
                <p>Marca: ${producto.marca}</p>
                <p>Modelo: ${producto.modelo}</p>
                <p>Precio: ${producto.precio}</p>
                <p>Cantidad: ${producto.cantidad}</p>
                <p>Proveedor: ${producto.proveedor}</p>
                <p>Teléfono del proveedor: ${producto.telefonoProveedor}</p>
                <p>Correo del proveedor: ${producto.correoProveedor}</p>
                <p>Fecha de ingreso: ${producto.fechaIngreso}</p>
                <p>Garantía: ${producto.garantia} meses</p>
                <p>Ubicación: ${producto.ubicacion}</p>
                <p>Estado: ${producto.estado}</p>
                <p>Descripción: ${producto.descripcion}</p>
            </div>
        `;
    }
}

formProductos.addEventListener("submit", function (event) {

    event.preventDefault();

    // Obtener los datos del formulario
    const datos = new FormData(formProductos);

    // Validar que no haya campos vacíos
    for (const [campo, valor] of datos) {
        if (valor.trim() === "") {
            alert("Todos los campos son obligatorios");
            return;
        }
    }

    // Crear objeto producto
    const nuevoProducto = Object.fromEntries(datos);

    // Obtener productos guardados y agregar el nuevo
    const productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.push(nuevoProducto);

    // Guardar en LocalStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    alert("Producto guardado");

    formProductos.reset();

    mostrarProductos();

});

// Mostrar los productos al cargar la página
mostrarProductos();
