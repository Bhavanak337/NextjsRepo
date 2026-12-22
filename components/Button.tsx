"use client";
import React from "react";

const Button: React.FC = () => {
  const handleClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };

  return (
    <button id="bookRideBtn" className="button" onClick={handleClick} type="button">
      Book a Ride
    </button>
  );
};

export default Button;
