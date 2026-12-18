import React from "react";
import "./Navbar.css";

export default function Navbar({ name, address, rating }) {
  return (
    <section className="navbar">
      <h1 className="navbar-title">{name}</h1>
      <span className="info-line">Address: {address}</span>
      <span className="info-line">Rating: {rating}</span>
    </section>
  );
}