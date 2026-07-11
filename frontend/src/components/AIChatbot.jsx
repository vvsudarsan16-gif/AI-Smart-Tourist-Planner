import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Bot, ArrowRight, User } from 'lucide-react';

const AIChatbot = ({ selectedCityId, cities }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I am your AI Travel Assistant. Ask me anything about hotels, sightseeing, local food, or safety checklists!" }
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const activeCity = cities.find(c => c.id === selectedCityId);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message;
    setMessage('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          destination: selectedCityId
        })
      });

      if (!response.ok) throw new Error("Chatbot API failed");
      const resData = await response.json();
      
      setMessages(prev => [...prev, { role: 'assistant', text: resData.reply }]);
    } catch (err) {
      console.error(err);
      // Hard fallback message
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: "I am having trouble accessing the server. Make sure the backend is active!" 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '25px', right: '25px', zIndex: 999 }}>
      
      {/* Floating Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: 'var(--gold-primary)',
            color: '#fff',
            border: '2px solid var(--gold-light)',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-glass)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.08)';
            e.currentTarget.style.backgroundColor = 'var(--gold-light)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.backgroundColor = 'var(--gold-primary)';
          }}
          title="AI Trip Assistant Chat"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div style={{
          width: '360px',
          height: '480px',
          background: 'var(--glass-bg)',
          border: '2px solid var(--gold-primary)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-glass)',
          display: 'flex',
          flexDirection: 'column',
          backdropFilter: 'blur(16px)',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '15px',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bot size={20} style={{ color: 'var(--gold-light)' }} />
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--gold-light)' }}>Voyager AI Assistant</strong>
                {activeCity && (
                  <div style={{ fontSize: '0.7rem', color: 'var(--bg-parchment)' }}>
                    Guiding in {activeCity.name}
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: 'var(--bg-parchment)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages list */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '15px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }} className="hide-scrollbar">
            {messages.map((msg, index) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignSelf: isAssistant ? 'flex-start' : 'flex-end',
                    maxWidth: '85%',
                    gap: '6px'
                  }}
                >
                  {isAssistant && <Bot size={14} style={{ color: 'var(--gold-light)', marginTop: '6px', flexShrink: 0 }} />}
                  <div style={{
                    background: isAssistant ? 'rgba(255,255,255,0.05)' : 'var(--gold-primary)',
                    color: isAssistant ? 'var(--glass-text)' : '#fff',
                    border: isAssistant ? '1px solid var(--glass-border)' : 'none',
                    borderRadius: isAssistant ? '12px 12px 12px 2px' : '12px 12px 2px 12px',
                    padding: '8px 12px',
                    fontSize: '0.8rem',
                    lineHeight: '1.4',
                    whiteSpace: 'pre-line'
                  }}>
                    {msg.text}
                  </div>
                  {!isAssistant && <User size={14} style={{ color: 'var(--gold-light)', marginTop: '6px', flexShrink: 0 }} />}
                </div>
              );
            })}
            
            {/* Loading dots */}
            {loading && (
              <div style={{ display: 'flex', gap: '4px', paddingLeft: '20px', alignSelf: 'flex-start' }}>
                <span className="compass-rose" style={{ display: 'inline-block', fontSize: '0.85rem' }}>🧭</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--gold-light)' }}>AI Guide is typing...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '10px 15px',
              borderTop: '1px solid var(--glass-border)',
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask guidance (e.g. 'local food')..."
              style={{
                flex: 1,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid var(--gold-primary)',
                borderRadius: '16px',
                padding: '8px 14px',
                fontSize: '0.8rem',
                color: 'var(--glass-text)',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: 'var(--gold-primary)',
                border: 'none',
                color: '#fff',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIChatbot;
