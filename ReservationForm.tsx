"use client";
import React, { useRef, useState, useEffect } from "react";

const guestOptions = [
  { value: "", label: "Choose guests" },
  { value: "2", label: "2 guests" },
  { value: "4", label: "4 guests" },
  { value: "6", label: "6 guests" }
];

const ReservationForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ message: string; type: "success" | "error" | "" }>({ message: "", type: "" });

  // Set min date to today
  useEffect(() => {
    if (dateRef.current) {
      const today = new Date();
      const offset = today.getTimezoneOffset() * 60000;
      const localISODate = new Date(today.getTime() - offset).toISOString().slice(0, 10);
      dateRef.current.min = localISODate;
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ message: "", type: "" });
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setStatus({ message: "Please complete all required fields.", type: "error" });
      return;
    }
    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    setStatus({ message: `Thanks, ${name}. Your reservation request is ready.`, type: "success" });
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
        <input id="reservation-date" name="date" type="date" required ref={dateRef} />
      </label>
      <label>
        Guests
        <select name="guests" required defaultValue="">
          {guestOptions.map(opt => (
            <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="button">Request reservation</button>
      <p
        id="form-status"
        role="status"
        aria-live="polite"
        className={status.type ? status.type : undefined}
      >
        {status.message}
      </p>
    </form>
  );
};

export default ReservationForm;
