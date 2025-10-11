import React from "react";

function ItemDetail({ product }) {
  return (
    <div className="d-flex justify-content-center align-items-center flex-column mt-5">
      <img src={product.img} alt={product.name} style={{ width: "300px", borderRadius: "10px" }} />
      <h2 className="mt-3">{product.name}</h2>
      <p>{product.description}</p>
      <p className="fw-bold">${product.price}</p>
      <button className="btn btn-dark">Agregar al carrito</button>
    </div>
  );
}

export default ItemDetail;
