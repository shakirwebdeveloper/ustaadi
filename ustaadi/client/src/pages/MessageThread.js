import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const MessageThread = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [conversation, setConversation] = useState(null);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/messages/${id}`);
        setConversation(data.conversation);
        setMessages(data.messages);
      } catch { /* silent */ }
      setLoading(false);
    };
    fetch();
  }, [id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() && !file) return;
    setSending(true);
    try {
      const formData = new FormData();
      formData.append('text', text);
      if (file) formData.append('file', file);

      const { data } = await API.post(`/messages/${id}/messages`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessages([...messages, data.message]);
      setText('');
      setFile(null);
    } catch { /* silent */ }
    setSending(false);
  };

  const other = conversation?.participants?.find((p) => p._id !== user?._id);

  if (loading) return <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 60 }}>Loading...</div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <Link to="/inbox" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to Inbox
      </Link>

      {conversation && (
        <Link to={`/user/${other?._id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, textDecoration: 'none' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontWeight: 600, fontSize: '0.9rem' }}>
            {other?.avatar ? <img src={other.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : other?.name?.charAt(0).toUpperCase()}
          </div>
          <span style={{ fontWeight: 600, fontSize: '1rem' }}>{other?.name}</span>
        </Link>
      )}

      <div className="card" style={{ padding: 16, height: 400, overflowY: 'auto', marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {messages.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 40 }}>No messages yet. Say hello!</div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.sender?._id === user?._id;
            return (
              <div key={msg._id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '75%', padding: '10px 16px', borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: isMe ? 'var(--accent)' : 'var(--bg-card)',
                  color: isMe ? 'var(--bg-primary)' : 'var(--text-primary)',
                  fontSize: '0.88rem', lineHeight: 1.5,
                }}>
                  {msg.text && <p>{msg.text}</p>}
                  {msg.file && (
                    <div style={{ marginTop: 4 }}>
                      {msg.file.type?.startsWith('image/') ? (
                        <img src={msg.file.url} alt={msg.file.name} style={{ maxWidth: 200, borderRadius: 8 }} />
                      ) : msg.file.type?.startsWith('video/') ? (
                        <video src={msg.file.url} controls style={{ maxWidth: 200, borderRadius: 8 }} />
                      ) : (
                        <a href={msg.file.url} target="_blank" rel="noopener noreferrer" style={{ color: isMe ? 'var(--bg-primary)' : 'var(--accent)', textDecoration: 'underline', fontSize: '0.82rem' }}>
                          📎 {msg.file.name}
                        </a>
                      )}
                    </div>
                  )}
                  <div style={{ fontSize: '0.68rem', opacity: 0.6, marginTop: 4, textAlign: 'right' }}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <textarea value={text} onChange={(e) => setText(e.target.value)} className="form-input" placeholder="Type a message..." rows={2} style={{ minHeight: 44 }} />
          {file && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>📎 {file.name}</div>}
        </div>
        <label style={{ cursor: 'pointer', padding: '10px', color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} style={{ display: 'none' }} />
        </label>
        <button type="submit" className="btn btn-primary btn-sm" disabled={sending || (!text.trim() && !file)}>
          {sending ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default MessageThread;
