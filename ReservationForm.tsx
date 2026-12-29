"use client";
import React, { useRef, useState, useEffect } from "react";

const ReservationForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error" | ""; message: string }>({ type: "", message: "" });
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    // Set min date to today
    const today = new Date();
    const offset = today.getTimezoneOffset() * 60000;
    const localISODate = new Date(today.getTime() - offset).toISOString().slice(0, 10);
    setMinDate(localISODate);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus({ type: "", message: "" });
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setFormStatus({ type: "error", message: "Please complete all required fields." });
      return;
    }
    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    setFormStatus({ type: "success", message: `Thanks, ${name}. Your reservation request is ready.` });
    form.reset();
  };

  return (
    <form id="reservation-form" className="reservation-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" minLength={2} required />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Date
        <input id="reservation-date" name="date" type="date" required min={minDate} />
      </label>
      <label>
        Guests
        <select name="guests" required defaultValue="">
          <option value="">Choose guests</option>
          <option value="2">2 guests</option>
          <option value="4">4 guests</option>
          <option value="6">6 guests</option>
        </select>
      </label>
      <button type="submit" className="button">Request reservation</button>
      <p
        id="form-status"
        role="status"
        aria-live="polite"
        className={formStatus.type ? formStatus.type : undefined}
      >
        {formStatus.message}
      </p>
    </form>
  );
};

export default ReservationForm;
