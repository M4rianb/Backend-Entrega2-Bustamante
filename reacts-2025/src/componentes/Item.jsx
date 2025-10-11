import React from "react";
import { Link } from "react-router-dom";

function Item({ item }) {
  return (
    <div className="card m-3 shadow-sm" style={{ width: "18rem" }}>
      <img src={item.img} className="card-img-top" alt={item.name} />
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text">${item.price}</p>
        <Link to={`/item/${item.id}`} className="btn btn-dark">
          Ver Detalle
        </Link>
      </div>
    </div>
  );
}

export default Item;
