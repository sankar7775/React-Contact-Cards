import { useState } from 'react';

const initialForm = { name: '', email: '', phone: '' };

export default function ContactForm({ onAddContact }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (!name || !email || !phone) {
      setError('Please complete all three fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    onAddContact({ name, email, phone });
    setForm(initialForm);
    setError('');
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="contact-name">Full name</label>
      <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Asha Kumar" autoComplete="name" />
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="asha@example.com" autoComplete="email" />
      <label htmlFor="contact-phone">Phone number</label>
      <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" autoComplete="tel" />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="submit-button" type="submit">Add contact <span aria-hidden="true">↗</span></button>
      <p className="form-note">Your contact card will be added to the list on this page.</p>
    </form>
  );
}