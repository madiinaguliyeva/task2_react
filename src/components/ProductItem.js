import React from "react";
import "./ProductItem.css";

export default function ProductItem({ movie, no }) {
  const imgStyle = {
    width: "210px",
    height: "300px",
    border: movie.imdb >= 7 ? "3px solid gold" : "3px solid gray",
  };

  return (
    <div className="movie-card">
      <div className="box">
        <img style={imgStyle} src={movie.img} alt={movie.name} />
        <span className="movie-no">#{no + 1}</span>
        {movie.imdb >= 7 && <h3 className="top-badge">TOP</h3>}
      </div>

      <h2 className="movie-name">{movie.name}</h2>
      <h3 className="movie-genre">{movie.genre}</h3>

      <div className="movie-line">Director: {movie.rejissor}</div>
      <div className="movie-line">
        IMDB: {movie.imdb} | Finance: {movie.finance}M$
      </div>
      <div className="movie-line">{movie.description}</div>
    </div>
  );
}