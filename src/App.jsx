import { useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import UserList from './components/UserList.jsx';

export default function App() {
  const [contacts, setContacts] = useState([]);

  function addContact(contact) {
    const newContact = {
      ...contact,
      id: globalThis.crypto?.randomUUID?.() ?? `contact-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    };
    setContacts((currentContacts) => [...currentContacts, newContact]);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Contact Cards home">
          <span className="brand-mark">C</span>
          <span>contact<span className="brand-light">cards</span></span>
        </a>
        <span className="topbar-note">REACT COMPONENTS PROJECT</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> SIMPLE PEOPLE DIRECTORY</p>
          <h1>Your people,<br /><span>beautifully</span> organised.</h1>
          <p className="hero-description">
            Add a contact and watch your directory grow. A simple React app built with reusable components, props and state.
          </p>
          <a className="text-link" href="#create-contact">Create your first contact <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-card card-back"><span className="mini-avatar lavender">A</span><i /><i /></div>
          <div className="floating-card card-front"><span className="mini-avatar lime">S</span><div><b>People first.</b><small>One card at a time</small></div><span className="spark">✳</span></div>
          <span className="art-caption">01 / CONNECT</span>
        </div>
      </section>

      <section className="workspace" aria-label="Contact creation and contact list">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR DIRECTORY</p><h2>Build your circle.</h2></div>
          <span className="count-pill">{contacts.length} {contacts.length === 1 ? 'CONTACT' : 'CONTACTS'}</span>
        </div>
        <div className="workspace-grid">
          <section className="form-panel" id="create-contact">
            <div className="panel-heading"><span className="step-number">01</span><div><h3>Add a contact</h3><p>Enter the details below.</p></div></div>
            <ContactForm onAddContact={addContact} />
          </section>
          <section className="list-panel">
            <div className="panel-heading"><span className="step-number">02</span><div><h3>Your contacts</h3><p>New cards appear here instantly.</p></div></div>
            <UserList contacts={contacts} />
          </section>
        </div>
      </section>

      <footer className="footer"><span>CONTACTCARDS / REACT + JAVASCRIPT</span><span>Built with reusable components <b>✳</b></span></footer>
    </main>
  );
}