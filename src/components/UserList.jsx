import ContactCard from './ContactCard.jsx';

export default function UserList({ contacts }) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h4>Your list is ready.</h4>
        <p>Add a contact using the form and the card will appear here.</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {contacts.map((contact, index) => (
        <ContactCard key={contact.id} contact={contact} index={index} />
      ))}
    </div>
  );
}