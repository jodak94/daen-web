'use client';

import { useState } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

const inputStyle: React.CSSProperties = {
  width: '100%',
  border: '1px solid rgba(45,122,39,0.2)',
  borderRadius: '8px',
  padding: '11px 14px',
  fontSize: '14px',
  fontFamily: 'var(--font-body, system-ui)',
  color: 'var(--text)',
  backgroundColor: 'var(--white)',
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '13px',
  fontFamily: 'var(--font-body, system-ui)',
  fontWeight: 500,
  color: 'var(--text)',
  marginBottom: '6px',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message ?? 'Error al enviar el mensaje. Intente nuevamente.');
      }

      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado. Intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'var(--green)';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(45,122,39,0.1)';
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'rgba(45,122,39,0.2)';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <section id="contacto" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: 'var(--green)', fontFamily: 'var(--font-body, system-ui)' }}
          >
            Contacto
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading, system-ui)',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--text)',
              letterSpacing: '-0.02em',
            }}
          >
            Estamos para ayudarte
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Info */}
          <div>
            <p
              className="mb-8"
              style={{
                fontFamily: 'var(--font-body, system-ui)',
                fontSize: '15px',
                lineHeight: 1.8,
                color: 'var(--text-soft)',
              }}
            >
              ¿Tenés consultas sobre nuestros análisis, precios o cómo llegar? Completá el
              formulario y nuestro equipo se comunicará con vos a la brevedad.
            </p>

            <div className="flex flex-col gap-5">
              {[
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  ),
                  title: 'Dirección',
                  value: 'Teniente Rivas 111214, Ñemby',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  ),
                  title: 'Teléfono',
                  value: '+595 (972) 73 53 40',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  ),
                  title: 'Email',
                  value: 'contacto@daen.com.py',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ),
                  title: 'Horarios',
                  value: 'Lun–Vie: 07:00–17:00 · Sáb: 07:00–12:00',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 p-2.5 rounded-lg"
                    style={{ backgroundColor: 'var(--green-tint)' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--green)' }}>
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm mb-0.5"
                      style={{ color: 'var(--text)', fontFamily: 'var(--font-body, system-ui)' }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: 'var(--text-soft)', fontFamily: 'var(--font-body, system-ui)' }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: 'var(--off-white)', border: '1px solid rgba(45,122,39,0.1)' }}
          >
            {submitted ? (
              <div className="text-center py-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: 'var(--green-tint)' }}
                >
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--green)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{ fontFamily: 'var(--font-heading, system-ui)', color: 'var(--text)' }}
                >
                  ¡Mensaje enviado!
                </h3>
                <p
                  className="text-sm mb-6"
                  style={{ color: 'var(--text-soft)', fontFamily: 'var(--font-body, system-ui)' }}
                >
                  Nuestro equipo se comunicará contigo pronto.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium underline"
                  style={{ color: 'var(--green)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body, system-ui)' }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3
                  className="font-bold text-xl mb-1"
                  style={{ fontFamily: 'var(--font-heading, system-ui)', color: 'var(--text)' }}
                >
                  Envianos un mensaje
                </h3>

                {error && (
                  <div
                    className="rounded-lg px-4 py-3 text-sm"
                    style={{
                      backgroundColor: 'rgba(220,38,38,0.06)',
                      border: '1px solid rgba(220,38,38,0.2)',
                      color: '#b91c1c',
                      fontFamily: 'var(--font-body, system-ui)',
                    }}
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label style={labelStyle}>Nombre *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    style={inputStyle}
                    onFocus={focusInput}
                    onBlur={blurInput}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    style={inputStyle}
                    onFocus={focusInput}
                    onBlur={blurInput}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Teléfono</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+595 000 000 000"
                    style={inputStyle}
                    onFocus={focusInput}
                    onBlur={blurInput}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Mensaje *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="¿En qué podemos ayudarte?"
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={focusInput}
                    onBlur={blurInput}
                  />
                </div>

                <p
                  className="text-xs"
                  style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body, system-ui)' }}
                >
                  * Campos obligatorios. Nos comprometemos a responder en menos de 24 horas hábiles.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-green"
                  style={{ fontFamily: 'var(--font-body, system-ui)', opacity: loading ? 0.6 : 1 }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    'Enviar mensaje'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
