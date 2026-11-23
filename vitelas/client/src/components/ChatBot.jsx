import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import { waLink } from '../config/socials';
import { BOT_NAME, GREETING, FALLBACK, FAQ, SMALL_TALK } from '../config/faq';
import { findAnswer } from '../utils/faqMatch';

// Asistente de preguntas frecuentes. No usa servidor ni IA: las respuestas están
// escritas en config/faq.js. Si no sabe algo, ofrece seguir por WhatsApp.

const TYPING_MS = 550;
const TEASER_DELAY_MS = 4000;
const TEASER_HIDE_MS = 9000;
const TEASER_KEY = 'vitelas-chat-teaser';

let nextId = 1;
const message = (from, text, actions) => ({ id: nextId++, from, text, actions });

function readSeen() {
  try {
    return sessionStorage.getItem(TEASER_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(TEASER_KEY, '1');
  } catch {
    // Sin almacenamiento (modo privado): no pasa nada, solo se volvería a mostrar
  }
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState(() => [message('bot', GREETING)]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const timerRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Burbuja "¿Tienes dudas?" una vez por visita
  useEffect(() => {
    if (readSeen()) return undefined;
    const show = setTimeout(() => setTeaser(true), TEASER_DELAY_MS);
    const hide = setTimeout(() => {
      setTeaser(false);
      markSeen();
    }, TEASER_DELAY_MS + TEASER_HIDE_MS);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  // Al abrir: foco en el campo de texto, Escape para cerrar
  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.body.classList.add('chat-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('chat-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Bajar al último mensaje
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  // Limpiar el temporizador de "escribiendo…" al desmontar
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const toggle = () => {
    setOpen((v) => !v);
    setTeaser(false);
    markSeen();
  };

  const ask = (question, topic) => {
    const text = question.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, message('user', [text])]);
    setInput('');
    setTyping(true);

    const result = topic ? { answer: topic.answer, actions: topic.actions } : findAnswer(text, FAQ, SMALL_TALK);
    const reply = result
      ? message('bot', result.answer, result.actions)
      : message('bot', FALLBACK, [
          { label: 'Preguntar por WhatsApp', whatsapp: `Hola Vitela’s 👋, tengo una duda: ${text}` },
        ]);

    timerRef.current = setTimeout(() => {
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, TYPING_MS);
  };

  const goTo = (to) => {
    setOpen(false);
    if (to !== pathname) navigate(to);
  };

  return (
    <div className="chatbot">
      {open && (
        <section className="chat-panel" role="dialog" aria-label={BOT_NAME}>
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true"><Icon name="chat" size={20} /></span>
            <div className="chat-title">
              <strong>{BOT_NAME}</strong>
              <span><i className="chat-dot" aria-hidden="true" /> Respuestas al instante</span>
            </div>
            <button
              type="button"
              className="chat-close"
              aria-label="Cerrar asistente"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
            >
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg is-${m.from}`}>
                <div className="chat-bubble">
                  {m.text.map((t) => <p key={t}>{t}</p>)}
                </div>
                {m.actions && (
                  <div className="chat-actions">
                    {m.actions.map((a) => {
                      if (a.to) {
                        return (
                          <button key={a.label} type="button" className="chat-action" onClick={() => goTo(a.to)}>
                            {a.label} <Icon name="arrow" size={14} />
                          </button>
                        );
                      }
                      const href = a.whatsapp ? waLink(a.whatsapp) : a.href;
                      const external = !href.startsWith('tel:');
                      return (
                        <a
                          key={a.label}
                          className={`chat-action ${a.whatsapp ? 'is-whatsapp' : ''}`}
                          href={href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {a.whatsapp && <Icon name="whatsapp" size={14} />}
                          {a.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat-msg is-bot">
                <div className="chat-bubble chat-typing" aria-label="Escribiendo">
                  <span /><span /><span />
                </div>
              </div>
            )}
          </div>

          <div className="chat-suggestions" aria-label="Temas frecuentes">
            {FAQ.map((t) => (
              <button
                key={t.id}
                type="button"
                className="chat-chip"
                disabled={typing}
                onClick={() => ask(t.label, t)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta…"
              aria-label="Escribe tu pregunta"
              maxLength={300}
              enterKeyHint="send"
            />
            <button type="submit" className="chat-send" aria-label="Enviar" disabled={!input.trim() || typing}>
              <Icon name="send" size={18} />
            </button>
          </form>
        </section>
      )}

      {teaser && !open && (
        <button type="button" className="chat-teaser" onClick={toggle}>
          ¿Tienes dudas? <strong>Pregúntame</strong>
        </button>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`chat-launcher ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Cerrar asistente' : 'Abrir asistente de preguntas'}
        aria-expanded={open}
        onClick={toggle}
      >
        <Icon name={open ? 'close' : 'chat'} size={24} />
      </button>
    </div>
  );
}
