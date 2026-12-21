"use client";
import React from "react";

const BookRideButton: React.FC = () => {
  const handleClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };
  return (
    <button className="book-ride-btn" type="button" onClick={handleClick} aria-label="Book a Ride">
      Book a Ride
    </button>
  );
};

export default BookRideButton;
