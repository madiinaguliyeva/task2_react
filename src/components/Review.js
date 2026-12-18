import React from "react";
import "./Review.css";
import ReviewItem from "./ReviewItem";

export default function Review({ reviews }) {
  return (
    <section className="review-section">
      <h1 className="review-title">Reviews ({reviews.length})</h1>

      <div className="review-box">
        {reviews.length == 0 ? (
          <h3>No reviews yet</h3>
        ) : (
          reviews.map((r) => {
            return <ReviewItem key={r.id} review={r} />;
          })
        )}
      </div>
    </section>
  );
}