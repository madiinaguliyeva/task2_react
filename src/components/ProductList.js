import React from "react";
import "./ProductList.css";
import ProductItem from "./ProductItem";

export default function ProductList({ movies }) {
  let counter = 0;

  return (
    <section className="product-list">
      <h1 className="list-title">Now Showing</h1>

      <div className="list-box">
        {movies.length == 0 ? (
          <h1>No movies found</h1>
        ) : (
          movies.map((m) => {
            return <ProductItem key={++counter} movie={m} no={counter} />;
          })
        )}
      </div>
    </section>
  );
}