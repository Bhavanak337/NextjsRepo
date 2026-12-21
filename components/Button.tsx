"use client";

const Button: React.FC = () => {
  const handleClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };

  return (
    <button className="book-ride-btn" onClick={handleClick} id="bookRideBtn">
      Book a Ride
    </button>
  );
};

export default Button;
