"use client";

import React from "react";

interface ButtonProps {
  label: string;
}

const Button: React.FC<ButtonProps> = ({ label }) => {
  const handleClick = () => {
    alert("Hello from JavaScript!");
  };

  return (
    <button type="button" onClick={handleClick}>
      {label}
    </button>
  );
};

export default Button;
