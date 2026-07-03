const productos = [
  {
    id: 1,
    nombre: "Sahumerios de lavanda",
    precio: 1200,
    descripcion: "Ideales para relajar el ambiente y acompañar momentos de calma."
  },
  {
    id: 2,
    nombre: "Vela energética",
    precio: 2500,
    descripcion: "Vela artesanal para armonizar espacios y crear una atmósfera cálida."
  },
  {
    id: 3,
    nombre: "Piedra amatista",
    precio: 3200,
    descripcion: "Cristal asociado a la protección, la intuición y la tranquilidad."
  },
  {
    id: 4,
    nombre: "Aceite esencial de eucalipto",
    precio: 2800,
    descripcion: "Aroma fresco para usar en hornillos, difusores o rutinas de relajación."
  },
  {
    id: 5,
    nombre: "Sahumerio de palo santo",
    precio: 1800,
    descripcion: "Aroma suave y natural para limpiar y armonizar espacios."
  }
];

let carrito = [];

const contenedorProductos = document.getElementById("lista-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const botonVaciar = document.getElementById("vaciar-carrito");
const botonConfirmar = document.getElementById("confirmar-compra");

function mostrarProductos() {
  contenedorProductos.innerHTML = "";

  productos.forEach(function(producto) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("producto");

    tarjeta.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p class="descripcion">${producto.descripcion}</p>
      <span class="precio">$${producto.precio}</span>
      <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
        Agregar al carrito
      </button>
    `;

    contenedorProductos.appendChild(tarjeta);
  });
}

function agregarAlCarrito(idProducto) {
  const productoElegido = productos.find(function(producto) {
    return producto.id === idProducto;
  });

  const productoEnCarrito = carrito.find(function(producto) {
    return producto.id === idProducto;
  });

  if (productoEnCarrito) {
    productoEnCarrito.cantidad += 1;
  } else {
    carrito.push({
      id: productoElegido.id,
      nombre: productoElegido.nombre,
      precio: productoElegido.precio,
      cantidad: 1
    });
  }

  mostrarCarrito();
}

function mostrarCarrito() {
  listaCarrito.innerHTML = "";

  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<p class="carrito-vacio">El carrito está vacío.</p>`;
  }

  carrito.forEach(function(producto) {
    const item = document.createElement("div");
    item.classList.add("item-carrito");

    item.innerHTML = `
      <h3>${producto.nombre} x${producto.cantidad}</h3>
      <p>$${producto.precio * producto.cantidad}</p>
      <button class="btn-eliminar" onclick="eliminarDelCarrito(${producto.id})">
        Eliminar
      </button>
    `;

    listaCarrito.appendChild(item);
  });

  calcularTotal();
}

function eliminarDelCarrito(idProducto) {
  const productoEnCarrito = carrito.find(function(producto) {
    return producto.id === idProducto;
  });

  if (productoEnCarrito.cantidad > 1) {
    productoEnCarrito.cantidad -= 1;
  } else {
    carrito = carrito.filter(function(producto) {
      return producto.id !== idProducto;
    });
  }

  mostrarCarrito();
}

function calcularTotal() {
  let total = 0;

  carrito.forEach(function(producto) {
    total += producto.precio * producto.cantidad;
  });

  totalCarrito.textContent = `$${total}`;
}

function vaciarCarrito() {
  carrito = [];
  mostrarCarrito();
}

function confirmarCompra() {
  if (carrito.length === 0) {
    alert("El carrito está vacío. Agregá algún producto antes de confirmar la compra.");
    return;
  }

  let mensaje = "Hola, quiero confirmar esta compra:\n\n";
  let total = 0;

  carrito.forEach(function(producto) {
    const subtotal = producto.precio * producto.cantidad;

    mensaje += `- ${producto.nombre} x${producto.cantidad}: $${subtotal}\n`;
    total += subtotal;
  });

  mensaje += `\nTotal: $${total}`;

  const numeroWhatsApp = "5491128475369";
  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;

  window.open(urlWhatsApp, "_blank");
}

botonVaciar.addEventListener("click", vaciarCarrito);
botonConfirmar.addEventListener("click", confirmarCompra);

mostrarProductos();