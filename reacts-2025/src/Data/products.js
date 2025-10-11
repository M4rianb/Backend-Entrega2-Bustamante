const products = [
  { id: 1, name: "Jean Slim Fit", category: "jeans", price: 25000, img: "/jean1.jpg", description: "Corte moderno y cómodo." },
  { id: 2, name: "Jean Clásico", category: "jeans", price: 23000, img: "/jean2.jpg", description: "Ideal para el día a día." },
  { id: 3, name: "Campera de Jean", category: "camperas", price: 45000, img: "/campera1.jpg", description: "Estilo urbano." },
  { id: 4, name: "Remera Oversize", category: "remeras", price: 15000, img: "/remera1.jpg", description: "100% algodón, super cómoda." },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 1000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find((p) => p.id === parseInt(id))), 1000);
  });
};

export const getProductsByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.filter((p) => p.category === category)), 1000);
  });
};
