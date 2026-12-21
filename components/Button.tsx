"use client";

interface ButtonProps {
  label: string;
}

const Button = ({ label }: ButtonProps) => {
  const handleClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };

  return (
    <button className="hero-button" onClick={handleClick} type="button">
      {label}
    </button>
  );
};

export default Button;
