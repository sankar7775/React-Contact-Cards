const palettes = ['lime', 'lavender', 'peach', 'blue'];

export default function ContactCard({ contact, index }) {
  const initial = contact.name.trim().charAt(0).toUpperCase();
  const palette = palettes[index % palettes.length];

  return (
    <article className="contact-card">
      <div className={`contact-avatar ${palette}`} aria-hidden="true">{initial}</div>
      <div className="contact-details">
        <h4>{contact.name}</h4>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a>
      </div>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </article>
  );
}