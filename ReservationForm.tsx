"use client";
import React, { useRef, useState, useEffect } from "react";

const ReservationForm: React.FC = () => {
  const [status, setStatus] = useState<null | { type: "success" | "error"; message: string }>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Set min date to today
    if (dateRef.current) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateRef.current.min = `${yyyy}-${mm}-${dd}`;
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
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    setStatus({ type: "success", message: `Thanks, ${name}. Your reservation request is ready.` });
    form.reset();
  };

  return (
    <section id="reserve" className="section reservation-section">
      <h2>Reserve a table</h2>
      <form
        id="reservation-form"
        className="reservation-form"
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Name
          <input name="name" type="text" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="<EMAIL_ADDRESS_1>" />
        </label>
        <label>
          Date
          <input name="date" type="date" required ref={dateRef} />
        </label>
        <label>
          Time
          <select name="time" required defaultValue="">
            <option value="" disabled>
              Select time
            </option>
            <option value="08:00">08:00</option>
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
          </select>
        </label>
        <button type="submit" className="button">
          Request reservation
        </button>
        <span
          id="form-status"
          role="status"
          aria-live="polite"
          className={status ? status.type : undefined}
        >
          {status ? status.message : null}
        </span>
      </form>
    </section>
  );
};

export default ReservationForm;
