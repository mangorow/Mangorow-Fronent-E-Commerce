import React from "react";
import { Link, Outlet } from "react-router";
import "../App.css";

function RootLayout() {
  return (
    <div>
      <div className="free-shipping">
        🚚 Free shipping on orders over <span>50$</span>
      </div>
      <div className="header">
        <div className="logo">
          <div className="menu">
            <i class="fa-solid fa-bars"></i>
          </div>
          <div>
            <p>KH</p>
          </div>
        </div>
        <div className="nav-bar">
          <nav>
            <Link to="/" className="a">
              Home
            </Link>
            <Link to="/products" className="a">
              Product
            </Link>
            <Link to="/contact" className="a">
              Contact
            </Link>
            <Link to="/about" className="a">
              About
            </Link>
          </nav>
        </div>

        <div className="icon">
          <i class="fa-solid fa-heart"></i>
          <i class="fa-solid fa-user"></i>
          <i class="fa-solid fa-basket-shopping"></i>
        </div>
      </div>

      <Outlet />
    </div>
  );
}

export default RootLayout;
