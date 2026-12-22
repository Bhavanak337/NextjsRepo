"use client";

const BookRideButton = () => {
  const handleClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };

  return (
    <button id="bookRideBtn" type="button" onClick={handleClick}>
      Book a Ride
    </button>
  );
};

export default BookRideButton;
