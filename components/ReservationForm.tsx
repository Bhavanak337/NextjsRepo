"use client";
import React, { useRef, useState, useEffect } from "react";

export default function ReservationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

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
    if (form && !form.reportValidity()) {
      setStatus({ type: "error", message: "Please complete all required fields." });
      return;
    }
    const formData = new FormData(form!);
    const name = formData.get("name") as string;
    setStatus({ type: "success", message: `Thanks, ${name}. Your reservation request is ready.` });
    form!.reset();
  };

  return (
    <form id="reservation-form" className="reservation-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name
        <input type="text" id="name" name="name" required minLength={2} maxLength={40} placeholder="Your name" />
      </label>
      <label htmlFor="guests">Guests
        <select id="guests" name="guests" required defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
        </select>
      </label>
      <label htmlFor="reservation-date">Date
        <input type="date" id="reservation-date" name="date" ref={dateRef} required />
      </label>
      <label htmlFor="time">Time
        <input type="time" id="time" name="time" required />
      </label>
      <button className="button" type="submit">Request reservation</button>
      <div
        id="form-status"
        className={status.type ? status.type : undefined}
        aria-live="polite"
      >
        {status.message}
      </div>
    </form>
  );
}
