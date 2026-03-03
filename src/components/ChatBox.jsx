// ChatBox.jsx

import React from 'react';
import { IoMdSend } from 'react-icons/io';
import './ChatBox.css';

const ChatBox = ({ conversation, onSendMessage, onTextChange, messageText }) => {
  return (
    <section className="chat-box">
      <header className="chat-box__header">
        <img
          className="chat-box__avatar"
          src={conversation.avatarUrl ? `http://localhost:3000/uploads/${conversation.avatarUrl}` : "/profile.svg"}  // Provide a default avatar
          alt={`${conversation.name}'s Avatar`}
        />
        <h3 className="chat-box__name">{conversation.name || 'Unknown'}</h3>
      </header>

      <div className="chat-box__messages">
      
        {conversation.messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-box__message ${
              msg.isOwnMessage ? 'chat-box__message--own' : 'chat-box__message--other'
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <div className="chat-box__input-area">
        <input
          className="chat-box__input"
          value={messageText}
          onChange={onTextChange}
          placeholder="Type your message..."
          type="text"
        />
        <button className="chat-box__send-btn" onClick={onSendMessage}>
          <IoMdSend />
        </button>
      </div>
    </section>
  );
};

export default ChatBox;
