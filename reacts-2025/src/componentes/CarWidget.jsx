import React from "react";
import { FaShoppingCart } from "react-icons/fa";

function CartWidget() {
  return (
    <div className="d-flex align-items-center">
      <FaShoppingCart size={24} color="#333" />
      <span className="badge bg-danger ms-2">3</span>
    </div>
  );
}

export default CartWidget;
