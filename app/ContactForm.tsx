"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:a.sulzhyk@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Name" required /></div>
      <div className="form-row"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
      <div className="form-row"><label htmlFor="message">What are you building?</label><textarea id="message" name="message" rows={5} placeholder="A short note about the product, challenge, or role." required /></div>
      <button type="submit"><span>Prepare email</span><b>↗</b></button>
      <p className="form-note">Submitting opens your email app with the message prepared.</p>
    </form>
  );
}
