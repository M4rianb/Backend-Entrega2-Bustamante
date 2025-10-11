import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "./data/products";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const fetchData = categoryId ? getProductsByCategory(categoryId) : getProducts();
    fetchData.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <section className="text-center mt-4">
      <h1>{greeting || `Categoría: ${categoryId}`}</h1>
      <ItemList items={items} />
    </section>
  );
}

export default ItemListContainer;

