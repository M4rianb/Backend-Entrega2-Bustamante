import express from 'express';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import ProductManager from './src/managers/ProductManager.js'; // 👈 importá tu manager

// Configuración básica
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// Instancia de ProductManager (ajustá la ruta según tu carpeta)
const productManager = new ProductManager(path.join(__dirname, 'src', 'data', 'products.json'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// --- 🔹 RUTAS HTTP NORMALES (Entrega 1) ---
app.get('/api/products', async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const newProduct = await productManager.addProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear producto' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await productManager.deleteProduct(id);
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(404).json({ error: 'No se pudo eliminar el producto' });
  }
});

// --- 🔹 VISTAS CON HANDLEBARS (Entrega 2) ---
app.get('/', async (req, res) => {
  const products = await productManager.getProducts();
  res.render('home', { products });
});

app.get('/realtimeproducts', (req, res) => {
  res.render('realTimeProducts');
});

// --- 🔹 Servidor HTTP + Socket.io ---
const httpServer = app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en puerto ${PORT}`);
});

const io = new Server(httpServer);

// --- 🔹 WebSockets ---
io.on('connection', async (socket) => {
  console.log('🟢 Cliente conectado');

  // Enviamos lista inicial de productos
  socket.emit('updateProducts', await productManager.getProducts());

  // Agregar producto desde WebSocket
  socket.on('newProduct', async (data) => {
    await productManager.addProduct(data);
    const updatedProducts = await productManager.getProducts();
    io.emit('updateProducts', updatedProducts);
  });

  // Eliminar producto desde WebSocket
  socket.on('deleteProduct', async (id) => {
    await productManager.deleteProduct(id);
    const updatedProducts = await productManager.getProducts();
    io.emit('updateProducts', updatedProducts);
  });
});

