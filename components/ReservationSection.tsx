import React from "react";
import ReservationForm from "./ReservationForm";

const ReservationSection: React.FC = () => {
  return (
    <section id="reserve" className="section reservation-section">
      <h2>Reserve a table</h2>
      <ReservationForm />
    </section>
  );
};

export default ReservationSection;
