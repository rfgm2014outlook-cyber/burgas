// MENU MOBILE

function toggleMenu() {

  document
    .querySelector(".nav-links")
    .classList.toggle("active");

}

// VARIABLES

let carrito = [];

const listaCarrito =
  document.getElementById("listaCarrito");

const contadorHTML =
  document.getElementById("contador");

const totalHTML =
  document.getElementById("total");

const cartPanel =
  document.getElementById("cartPanel");

// ABRIR CARRITO

function toggleCart() {

  cartPanel.classList.toggle("active");

}

// AGREGAR PRODUCTOS

function agregarCarrito(nombre, precio) {

  const productoExistente =
    carrito.find(item => item.nombre === nombre);

  if (productoExistente) {

    productoExistente.cantidad++;

  } else {

    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });

  }

  actualizarCarrito();

}

// ACTUALIZAR CARRITO

function actualizarCarrito() {

  listaCarrito.innerHTML = "";

  let contador = 0;
  let total = 0;

  carrito.forEach((producto, index) => {

    contador += producto.cantidad;

    total += producto.precio * producto.cantidad;

    const div =
      document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `

      <div class="cart-info">

        <h4>
          🍔 ${producto.nombre}
        </h4>

        <p>
          Bs. ${producto.precio}
        </p>

        <div class="cantidad">

          <button onclick="disminuirCantidad(${index})">
            ➖
          </button>

          <span>
            ${producto.cantidad}
          </span>

          <button onclick="aumentarCantidad(${index})">
            ➕
          </button>

        </div>

      </div>

      <button
        class="remove-btn"
        onclick="eliminarProducto(${index})"
      >
        ✖
      </button>

    `;

    listaCarrito.appendChild(div);

  });

  contadorHTML.innerText = contador;

  totalHTML.innerText =
    "Total: Bs. " + total;

}

// AUMENTAR

function aumentarCantidad(index) {

  carrito[index].cantidad++;

  actualizarCarrito();

}

// DISMINUIR

function disminuirCantidad(index) {

  if (carrito[index].cantidad > 1) {

    carrito[index].cantidad--;

  } else {

    carrito.splice(index, 1);

  }

  actualizarCarrito();

}

// ELIMINAR

function eliminarProducto(index) {

  carrito.splice(index, 1);

  actualizarCarrito();

}

// ENVIAR WHATSAPP

function enviarWhatsApp() {

  if (carrito.length === 0) {

    alert("Tu carrito está vacío 🍔");

    return;

  }

  let mensaje =
    "🍔 *PEDIDO CRACKS BURGUER* %0A%0A";

  let total = 0;

  carrito.forEach((producto, index) => {

    const subtotal =
      producto.precio * producto.cantidad;

    total += subtotal;

    mensaje +=
      `${index + 1}. ${producto.nombre} x${producto.cantidad} - Bs. ${subtotal}%0A`;

  });

  mensaje +=
    `%0A🔥 TOTAL: Bs. ${total}`;

  window.open(
    `https://wa.me/59169056505?text=${mensaje}`,
    "_blank"
  );

}

// ANIMACIONES

const cards =
  document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    const top =
      card.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

      card.style.opacity = "1";

      card.style.transform =
        "translateY(0)";

    }

  });

});

cards.forEach(card => {

  card.style.opacity = "0";

  card.style.transform =
    "translateY(50px)";

  card.style.transition = "0.6s";

});
