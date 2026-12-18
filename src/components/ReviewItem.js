import React from "react";
import "./ReviewItem.css";

export default function ReviewItem({ review }) {
  return (
    <div className="review-item">
      <h3 className="review-user">{review.username}</h3>
      <span className="review-comment">{review.comment}</span>
    </div>
  );
}