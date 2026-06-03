import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, X, Send } from 'lucide-react';
import './Support.css';

const Support = () => {
    const [showChat, setShowChat] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! How can I help you today?", isBot: true }
    ]);
    const [inputText, setInputText] = useState("");

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newMessages = [...messages, { text: inputText, isBot: false }];
        setMessages(newMessages);
        setInputText("");

        // Simulate bot reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                text: "Thank you for your message. An agent will be with you shortly.",
                isBot: true
            }]);
        }, 1000);
    };

    return (
        <div className="support-page container">
            <div className="page-header">
                <h1>Help & Support</h1>
                <p>We are here to help you 24/7. Choose a method below.</p>
            </div>

            <div className="support-grid">
                <div className="contact-options">
                    <div className="option-card glass-panel">
                        <Phone className="opt-icon" size={32} />
                        <h3>Call Us</h3>
                        <p>Speak directly to an agent.</p>
                        <a href="tel:+15551234567" className="contact-link">+1 (555) 123-4567</a>
                    </div>
                    <div className="option-card glass-panel">
                        <Mail className="opt-icon" size={32} />
                        <h3>Email Us</h3>
                        <p>Get a response within 24 hours.</p>
                        <a href="mailto:support@skyglider.com" className="contact-link">support@skyglider.com</a>
                    </div>
                    <div className="option-card glass-panel">
                        <MessageCircle className="opt-icon" size={32} />
                        <h3>Live Chat</h3>
                        <p>Chat with our AI assistant.</p>
                        <button className="btn-primary" onClick={() => setShowChat(true)}>Start Chat</button>
                    </div>
                </div>

                <div className="faq-section glass-panel">
                    <h2>Frequently Asked Questions</h2>
                    <div className="faq-item">
                        <h4>How do I change my flight?</h4>
                        <p>You can change your flight through the "My Bookings" section or contact support.</p>
                    </div>
                    <div className="faq-item">
                        <h4>What is the baggage allowance?</h4>
                        <p>Standard economy allows one carry-on (7kg) and one checked bag (23kg).</p>
                    </div>
                    <div className="faq-item">
                        <h4>Can I cancel for a refund?</h4>
                        <p>Refund policies depend on your ticket class. Business class is fully refundable.</p>
                    </div>
                </div>
            </div>

            {/* Live Chat Widget */}
            {showChat && (
                <div className="chat-widget glass-panel">
                    <div className="chat-header">
                        <div className="chat-title">
                            <MessageCircle size={20} />
                            <span>Live Support</span>
                        </div>
                        <button className="close-chat" onClick={() => setShowChat(false)}>
                            <X size={20} />
                        </button>
                    </div>
                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.isBot ? 'bot' : 'user'}`}>
                                {msg.text}
                            </div>
                        ))}
                    </div>
                    <form className="chat-input-area" onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                        />
                        <button type="submit" className="send-btn">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Support;
