"use client";
import React, { useRef, useState, useEffect } from "react";

const todayString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const ReservationForm: React.FC = () => {
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = todayString();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setStatus({ type: "error", message: "Please complete all required fields." });
      return;
    }
    setStatus({ type: "success", message: "Reservation request submitted!" });
    form.reset();
  };

  return (
    <form id="reservation-form" className="reservation-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <label htmlFor="reservation-name">
        Name
        <input
          id="reservation-name"
          name="name"
          type="text"
          minLength={2}
          required
          placeholder="Your name"
        />
      </label>
      <label htmlFor="reservation-email">
        Email
        <input
          id="reservation-email"
          name="email"
          type="email"
          required
          placeholder="<EMAIL_ADDRESS_1>"
        />
      </label>
      <label htmlFor="reservation-date">
        Date
        <input
          id="reservation-date"
          name="date"
          type="date"
          required
          ref={dateRef}
        />
      </label>
      <label htmlFor="reservation-guests">
        Guests
        <select id="reservation-guests" name="guests" required defaultValue="">
          <option value="" disabled>
            Select number of guests
          </option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
        </select>
      </label>
      <button type="submit" className="button">
        Request reservation
      </button>
      <div
        id="form-status"
        className={status.type ? status.type : undefined}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </div>
    </form>
  );
};

export default ReservationForm;
