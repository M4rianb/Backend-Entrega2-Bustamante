import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import "./NavBar.css";

function NavBar() {
  return (
    <nav className="navbar bg-light shadow-sm px-4 d-flex justify-content-between align-items-center">
      <div className="navbar-brand d-flex align-items-center">
        <img src="/logo.png" alt="Logo" style={{ width: "60px", marginRight: "10px" }} />
        <h2 className="m-0">Marian’s Indumentaria</h2>
      </div>

      <ul className="nav">
        <li className="nav-item mx-2"><Link className="nav-link" to="/">Inicio</Link></li>
        <li className="nav-item mx-2"><Link className="nav-link" to="/category/jeans">Jeans</Link></li>
        <li className="nav-item mx-2"><Link className="nav-link" to="/category/camperas">Camperas</Link></li>
        <li className="nav-item mx-2"><Link className="nav-link" to="/category/remeras">Remeras</Link></li>
      </ul>

      <CartWidget />
    </nav>
  );
}

export default NavBar;

