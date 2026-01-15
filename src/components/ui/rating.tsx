// components/GoogleRating.tsx
import React from "react";

interface GoogleRatingProps {
  rating?: number; // default 4.8
  link?: string;   // default "/about/reviews"
}

const GoogleRating: React.FC<GoogleRatingProps> = ({
  rating = 4.8,
  link = "/about/reviews",
}) => {
  const widthPercentage = (rating / 5) * 100; // 5 stars scale

  return (
    <a href={link} className="flex items-center gap-2">
      <span>Google Rating</span>
      <span className="text-highlight-yellow font-semibold">{rating.toFixed(1)}</span>
      <div className="review-stars star-rating relative w-[100px] h-[20px]">
        <span
          className="star-rating-active star-rating-active--gold absolute top-0 left-0 h-full block overflow-hidden"
          style={{ width: `${widthPercentage}%` }}
        ></span>
      </div>
    </a>
  );
};

export default GoogleRating;
