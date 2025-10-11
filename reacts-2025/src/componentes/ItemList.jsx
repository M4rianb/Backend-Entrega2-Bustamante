import React from "react";
import Item from "./Item";

function ItemList({ items }) {
  return (
    <div className="d-flex flex-wrap justify-content-center mt-4">
      {items.map((prod) => (
        <Item key={prod.id} item={prod} />
      ))}
    </div>
  );
}

export default ItemList;
