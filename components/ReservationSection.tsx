import React from "react";
import ReservationForm from "./ReservationForm";

export default function ReservationSection() {
  return (
    <section id="reserve" className="section reservation-section" aria-labelledby="reserve-heading">
      <h2 id="reserve-heading">Reserve a table</h2>
      <ReservationForm />
    </section>
  );
}
