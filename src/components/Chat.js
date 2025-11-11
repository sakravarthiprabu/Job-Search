// pages/Chat.js
import React, { useState, useEffect, useRef } from "react";
import "./Chat.css";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Alex",
      text: "Hey, have you checked out the new job post?",
    },
    { id: 2, sender: "Sam", text: "Not yet, is it worth applying for?" },
    {
      id: 3,
      sender: "Alex",
      text: "Yeah, it looks promising. Remote and good pay!",
    },
    {
      id: 4,
      sender: "Sam",
      text: "Nice! I’ll check it now. Thanks for the heads up.",
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      <h2 className="chat-header">💬 Chat Between Alex & Sam</h2>
      <div className="chat-box">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message ${
              msg.sender === "Alex" ? "left" : "right"
            }`}
          >
            <span className="chat-sender">{msg.sender}:</span>
            <p className="chat-text">{msg.text}</p>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
};

export default Chat;
  