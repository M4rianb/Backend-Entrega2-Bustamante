const socket = io();

// Escuchar actualizaciones
socket.on('updateProducts', (products) => {
  const productList = document.getElementById('productList');
  productList.innerHTML = '';

  products.forEach((p) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${p.title}</strong> - $${p.price} <br><small>${p.description}</small>`;
    productList.appendChild(li);
  });
});

// Formulario para agregar producto
document.getElementById('productForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const product = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    price: parseFloat(document.getElementById('price').value)
  };

  socket.emit('newProduct', product);

  e.target.reset();
});

// Formulario para eliminar producto
document.getElementById('deleteForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const id = document.getElementById('deleteId').value;
  socket.emit('deleteProduct', id);

  e.target.reset();
});
