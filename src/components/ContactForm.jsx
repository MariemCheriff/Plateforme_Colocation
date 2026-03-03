import "./ContactForm.css";

import React, { useState } from 'react';

const ContactForm = ({ onSubmit }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ firstName, lastName, email, message });
  };

  return (
    <form onSubmit={handleSubmit} className="name-field">
      <div className="name-input">
        <div className="input-components">
          <div className="label4">Prénom</div>
          <input
            className="text-field"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div className="email-input">
          <div className="label6">Nom</div>
          <input
            className="text-field1"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
      </div>
      <div className="subject-input">
        <div className="label7">Email</div>
        <input
          className="text-field3"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="phone-field">
        <div className="label8">Message</div>
        <textarea
          className="text-field4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" className="button2">Envoyer</button>
    </form>
  );
};

export default ContactForm;
