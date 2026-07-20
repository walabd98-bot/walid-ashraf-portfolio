import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG, EMAILJS_CONFIG } from '../utils/constants';

export default function Contact() {
  const { t } = useLanguage();
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const isConfigured = EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY';

  // Initialize EmailJS once on mount
  useEffect(() => {
    if (isConfigured) {
      emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = t.contact.form.validation.name;
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.form.validation.email;
    }
    if (!formData.subject.trim()) newErrors.subject = t.contact.form.validation.subject;
    if (!formData.message.trim()) newErrors.message = t.contact.form.validation.message;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      if (!isConfigured) {
        throw new Error('EmailJS not configured. Please set up your credentials in src/utils/constants.js');
      }

      const result = await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        formRef.current,
      );

      if (result.status === 200) {
        setFormStatus({ type: 'success', message: t.contact.form.success });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      setFormStatus({ 
        type: 'error', 
        message: error.message === 'EmailJS not configured. Please set up your credentials in src/utils/constants.js'
          ? error.message
          : t.contact.form.error 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  useEffect(() => {
    if (formStatus.type) {
      const timer = setTimeout(() => setFormStatus({ type: '', message: '' }), 5000);
      return () => clearTimeout(timer);
    }
  }, [formStatus]);

  const contactCards = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      title: t.contact.cards.email.title,
      desc: t.contact.cards.email.desc,
      link: `mailto:${SITE_CONFIG.email}`,
      value: SITE_CONFIG.email,
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
        </svg>
      ),
      title: t.contact.cards.whatsapp.title,
      desc: t.contact.cards.whatsapp.desc,
      link: SITE_CONFIG.whatsappLink,
      value: SITE_CONFIG.whatsapp,
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: t.contact.cards.location.title,
      desc: t.contact.cards.location.desc,
      link: null,
      value: t.contact.locationValue,
    },
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t.contact.subtitle}</span>
            <h1 className="section-title">{t.contact.title}</h1>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-layout">
            {/* Form */}
            <div className="contact-form-wrapper">
              <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
                {/* 
                  EmailJS Template Variables — create these in your EmailJS dashboard:
                  {{name}}     — sender's full name
                  {{email}}    — sender's email address
                  {{subject}}  — message subject
                  {{message}}  — the actual message content
                  {{to_name}}  — "Walid Ashraf" (set this as a default in the template)
                */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">{t.contact.form.name}</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                      placeholder={t.contact.form.name}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">{t.contact.form.email}</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                      placeholder={t.contact.form.email}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">{t.contact.form.subject}</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'form-input-error' : ''}`}
                    placeholder={t.contact.form.subject}
                  />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="message">{t.contact.form.message}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input form-textarea ${errors.message ? 'form-input-error' : ''}`}
                    placeholder={t.contact.form.message}
                    rows={5}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading-spinner" />
                      {t.contact.form.sending}
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                      {t.contact.form.send}
                    </>
                  )}
                </button>

                {/* Status Message */}
                {formStatus.type && (
                  <div className={`form-status form-status-${formStatus.type}`}>
                    {formStatus.type === 'success' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="15" y1="9" x2="9" y2="15" />
                        <line x1="9" y1="9" x2="15" y2="15" />
                      </svg>
                    )}
                    {formStatus.message}
                  </div>
                )}
              </form>
            </div>

            {/* Contact Cards */}
            <div className="contact-cards-wrapper">
              <div className="contact-profile-card">
                <div className="contact-profile-avatar">
                  <img
                    src="/profile.png"
                    alt="Walid Ashraf"
                    className="contact-profile-img"
                    loading="lazy"
                    width="80"
                    height="80"
                  />
                </div>
                <div className="contact-profile-info">
                  <h3>{SITE_CONFIG.name}</h3>
                  <p>{SITE_CONFIG.title}</p>
                </div>
              </div>
              {contactCards.map((card, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-card-icon">{card.icon}</div>
                  <h3 className="contact-card-title">{card.title}</h3>
                  <p className="contact-card-desc">{card.desc}</p>
                  {card.link ? (
                    <a href={card.link} target="_blank" rel="noopener noreferrer" className="contact-card-link">
                      {card.value}
                    </a>
                  ) : (
                    <span className="contact-card-value">{card.value}</span>
                  )}
                </div>
              ))}

              {/* LinkedIn */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <h3 className="contact-card-title">{t.contact.linkedin}</h3>
                <p className="contact-card-desc">Connect with me professionally</p>
                <a href={SITE_CONFIG.linkedin} className="contact-card-link" target="_blank" rel="noopener noreferrer">
                  {SITE_CONFIG.linkedin}
                </a>
              </div>

              {/* GitHub */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </div>
                <h3 className="contact-card-title">{t.contact.github}</h3>
                <p className="contact-card-desc">Check out my code</p>
                <a href={SITE_CONFIG.github} className="contact-card-link" target="_blank" rel="noopener noreferrer">
                  {SITE_CONFIG.github}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-hero {
          padding: 10rem var(--space-xl) 2rem;
        }
        .contact-section {
          padding-top: var(--space-2xl);
        }
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: flex-start;
        }

        /* Form */
        .contact-form-wrapper {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          padding: var(--space-2xl);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }
        .form-group label {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--text-secondary);
        }
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          color: var(--text-primary);
          font-size: var(--text-sm);
          font-family: inherit;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }
        .form-input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }
        .form-input::placeholder {
          color: var(--text-dim);
        }
        .form-input-error {
          border-color: #EF4444;
        }
        .form-input-error:focus {
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
        }
        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }
        .form-error {
          font-size: var(--text-xs);
          color: #EF4444;
          font-weight: 500;
        }
        .btn-submit {
          width: 100%;
          padding: 0.875rem;
          font-size: var(--text-sm);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          color: white;
          border: none;
          border-radius: var(--radius-full);
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px var(--primary-glow);
        }
        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--primary-glow-strong);
        }
        .btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .loading-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .form-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: 500;
          animation: fadeIn 0.3s ease;
        }
        .form-status-success {
          background: rgba(16, 185, 129, 0.1);
          color: #10B981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }
        .form-status-error {
          background: rgba(239, 68, 68, 0.1);
          color: #EF4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        /* Contact Cards */
        .contact-cards-wrapper {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .contact-profile-card {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          padding: var(--space-lg) var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          margin-bottom: var(--space-sm);
          transition: all 0.3s ease;
        }
        .contact-profile-card:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-glow);
          transform: translateY(-2px);
        }
        .contact-profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid var(--border-color);
          flex-shrink: 0;
          box-shadow: 0 0 20px var(--primary-glow);
        }
        .contact-profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .contact-profile-info h3 {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: 0.125rem;
        }
        .contact-profile-info p {
          font-size: var(--text-sm);
          color: var(--text-muted);
          margin: 0;
        }
        .contact-card {
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          transition: all 0.3s ease;
        }
        .contact-card:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-glow);
        }
        .contact-card-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05));
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-md);
          color: var(--primary-light);
        }
        .contact-card-title {
          font-size: var(--text-base);
          font-weight: 700;
          margin-bottom: var(--space-xs);
        }
        .contact-card-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          margin-bottom: var(--space-sm);
        }
        .contact-card-link,
        .contact-card-value {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--primary-light);
          text-decoration: none;
          word-break: break-all;
        }
        .contact-card-link:hover {
          text-decoration: underline;
        }
        .contact-card-value {
          color: var(--text-muted);
        }

        @media (max-width: 1024px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
