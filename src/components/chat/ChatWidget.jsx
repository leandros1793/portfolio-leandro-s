import React, { useEffect, useRef, useState } from 'react';
import { RiRobot2Line, RiWhatsappLine } from 'react-icons/ri';
import { FiX } from 'react-icons/fi';
import { IoSend } from 'react-icons/io5';
import { useLang } from '../../i18n/LanguageContext';
import './chat.css';

const WHATSAPP = 'https://wa.me/5493512295662';
const MAX_USER_MESSAGES = 10;

const ChatWidget = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [fallback, setFallback] = useState(false);
  const endRef = useRef(null);

  const greeting = t(
    '¡Hola! Soy el asistente de Leandro. Preguntame sobre sus servicios, proyectos o cómo trabajar con él.',
    "Hi! I'm Leandro's assistant. Ask me about his services, projects or how to work with him."
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  const userCount = messages.filter((m) => m.role === 'user').length;
  const limitReached = userCount >= MAX_USER_MESSAGES;

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading || limitReached) return;
    const next = [...messages, { role: 'user', text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      const data = await r.json();
      if (data.reply) {
        setMessages([...next, { role: 'bot', text: data.reply }]);
      } else {
        setFallback(true);
      }
    } catch (err) {
      setFallback(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          className="chat-launcher"
          onClick={() => setOpen(true)}
          aria-label={t('Abrir asistente', 'Open assistant')}
          title={t('Preguntale al asistente', 'Ask the assistant')}
        >
          <RiRobot2Line />
        </button>
      )}

      {open && (
        <div className="chat-panel" role="dialog" aria-label={t('Asistente', 'Assistant')}>
          <div className="chat-header">
            <div className="chat-header__title">
              <RiRobot2Line />
              <div>
                <strong>{t('Asistente de Leandro', "Leandro's assistant")}</strong>
                <small>{t('Respuestas con IA', 'AI-powered answers')}</small>
              </div>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label={t('Cerrar', 'Close')}>
              <FiX />
            </button>
          </div>

          <div className="chat-body">
            <div className="chat-msg chat-msg--bot">{greeting}</div>
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-msg--${m.role}`}>{m.text}</div>
            ))}
            {loading && <div className="chat-msg chat-msg--bot chat-typing"><span /><span /><span /></div>}
            {(fallback || limitReached) && (
              <div className="chat-msg chat-msg--bot">
                {t(
                  'Para seguir, lo mejor es hablar directo con Leandro. Te responde rápido por WhatsApp.',
                  'To continue, the best option is to talk to Leandro directly. He replies quickly on WhatsApp.'
                )}
                <a className="chat-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <RiWhatsappLine /> {t('Escribir por WhatsApp', 'Message on WhatsApp')}
                </a>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="chat-input" onSubmit={send}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('Escribí tu pregunta…', 'Type your question…')}
              maxLength={800}
              disabled={loading || fallback || limitReached}
            />
            <button type="submit" disabled={loading || !input.trim() || fallback || limitReached} aria-label={t('Enviar', 'Send')}>
              <IoSend />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
