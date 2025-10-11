import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "./data/products";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    getProductById(itemId).then((res) => setProduct(res));
  }, [itemId]);

  return (
    <section className="text-center mt-5">
      {product ? <ItemDetail product={product} /> : <p>Cargando producto...</p>}
    </section>
  );
}

export default ItemDetailContainer;

