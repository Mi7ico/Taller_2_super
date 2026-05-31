const requisitos = [
  {
    id: "RF-001",
    texto: "El usuario podrá registrarse mediante correo electrónico."
  },
  {
    id: "RF-002",
    texto: "El usuario podrá iniciar sesión en la plataforma."
  },
  {
    id: "RF-003",
    texto: "El sistema mostrará el catálogo de productos disponibles."
  },
  {
    id: "RF-004",
    texto: "El cliente podrá agregar productos al carrito de compras."
  },
  {
    id: "RF-005",
    texto: "El cliente podrá confirmar pedidos en línea."
  },
  {
    id: "RF-006",
    texto: "El administrador podrá consultar reportes básicos de ventas."
  }
];

const contenedor = document.getElementById("lista-requisitos");

requisitos.forEach((requisito) => {
  const item = document.createElement("div");
  item.className = "requirement-item";
  item.innerHTML = `<strong>${requisito.id}</strong><p>${requisito.texto}</p>`;
  contenedor.appendChild(item);
});
