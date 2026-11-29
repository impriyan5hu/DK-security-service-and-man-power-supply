import { useState } from 'react';
import Icon from './Icon';
import { contactInfo, services } from '../data/siteData';

/* ── Validation ── */
function validate(fields) {
  const errors = {};
  const phone10 = fields.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
  if (fields.name.trim().length < 2)        errors.name    = 'Please enter your name.';
  if (!/^[6-9]\d{9}$/.test(phone10))        errors.phone   = 'Enter a valid 10-digit Indian mobile number.';
  if (!fields.service)                       errors.service = 'Please choose a service.';
  return errors;
}

/* ── Success panel ── */
function SuccessPanel({ name, waLink, onReset }) {
  return (
    <div className="form-success" role="status" tabIndex={-1}>
      <div className="form-success-icon">
        <Icon name="check" size={28} />
      </div>
      <h3>Thank you, {name}.</h3>
      <p>Your details are ready. Send them to us on WhatsApp or call us directly.</p>
      <div className="form-success-actions">
        <a className="btn btn-gold" href={waLink} target="_blank" rel="noopener noreferrer">
          <Icon name="message-circle" size={18} />
          Send on WhatsApp
        </a>
        <button className="btn btn-outline-navy" type="button" onClick={onReset}>
          Send another enquiry
        </button>
      </div>
    </div>
  );
}

/* ── Enquiry form ── */
function EnquiryForm() {
  const [fields, setFields]       = useState({ name: '', phone: '', service: '', message: '' });
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink]       = useState('#');

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const phone10 = fields.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
    const msg =
      `Hello, I would like a quote.\nName: ${fields.name.trim()}\nPhone: ${phone10}\nService: ${fields.service}` +
      (fields.message.trim() ? `\nMessage: ${fields.message.trim()}` : '');

    setWaLink(`https://wa.me/919695836820?text=${encodeURIComponent(msg)}`);
    setSubmitted(true);
  }

  function handleReset() {
    setFields({ name: '', phone: '', service: '', message: '' });
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return <SuccessPanel name={fields.name.trim() || 'you'} waLink={waLink} onReset={handleReset} />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="fld">
        <label htmlFor="name">Full Name</label>
        <input
          id="name" name="name" autoComplete="name" required
          aria-describedby="err-name" aria-invalid={!!errors.name}
          value={fields.name} onChange={handleChange}
          placeholder="Your name"
        />
        <span className="err" id="err-name" aria-live="polite">{errors.name}</span>
      </div>

      <div className="fld">
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required
          aria-describedby="err-phone" aria-invalid={!!errors.phone}
          value={fields.phone} onChange={handleChange}
          placeholder="10-digit mobile number"
        />
        <span className="err" id="err-phone" aria-live="polite">{errors.phone}</span>
      </div>

      <div className="fld">
        <label htmlFor="service">Service Required</label>
        <select
          id="service" name="service" required
          aria-describedby="err-service" aria-invalid={!!errors.service}
          value={fields.service} onChange={handleChange}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
        </select>
        <span className="err" id="err-service" aria-live="polite">{errors.service}</span>
      </div>

      <div className="fld">
        <label htmlFor="message">Message <span style={{ fontWeight: 400, color: 'var(--slate)', fontSize: '0.85em' }}>(optional)</span></label>
        <textarea
          id="message" name="message"
          placeholder="Site location, number of personnel needed, start date…"
          value={fields.message} onChange={handleChange}
        />
      </div>

      <button className="btn btn-gold form-submit-btn" type="submit">
        Send Enquiry
        <Icon name="send" size={17} />
      </button>
    </form>
  );
}

/* ── Contact info panel ── */
function InfoPanel() {
  return (
    <div className="contact-info-panel rv">
      <h3 className="contact-info-title">Get in touch directly</h3>

      <div className="contact-row">
        <div className="contact-row-icon"><Icon name="phone" size={20} /></div>
        <div className="contact-row-body">
          <b>Call Us</b>
          {contactInfo.phones.map((ph) => (
            <a key={ph.href} href={ph.href}>{ph.display}</a>
          ))}
        </div>
      </div>

      <div className="contact-row">
        <div className="contact-row-icon"><Icon name="map-pin" size={20} /></div>
        <div className="contact-row-body">
          <b>Office Address</b>
          <span>{contactInfo.address}</span>
        </div>
      </div>

      <div className="contact-row">
        <div className="contact-row-icon"><Icon name="clock" size={20} /></div>
        <div className="contact-row-body">
          <b>Availability</b>
          <span>Available 24 / 7 for urgent security needs</span>
        </div>
      </div>

      <hr className="contact-divider" />

      <div className="contact-action-btns">
        <a className="btn btn-gold" href={contactInfo.phones[0].href}>
          <Icon name="phone" size={18} />
          Call Now
        </a>
        <a className="btn btn-outline-white" href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer">
          <Icon name="message-circle" size={18} />
          WhatsApp Us
        </a>
      </div>

      <a className="map-card" href={contactInfo.mapsUrl} target="_blank" rel="noopener noreferrer">
        <div className="map-card-icon"><Icon name="map-pin" size={18} /></div>
        <div>
          <b>View on Google Maps</b>
          <span>Open our location and get directions.</span>
        </div>
      </a>
    </div>
  );
}

/* ── Section ── */
export default function Contact() {
  return (
    <section id="contact" className="contact-section section-light">
      <div className="wrap">
        <div className="rv" style={{ maxWidth: 580, marginBottom: 52 }}>
          <div className="gold-rule" />
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Request a quote.</h2>
          <p className="section-lead" style={{ marginBottom: 0 }}>
            Tell us what you need. We will come back to you promptly to discuss
            your site and provide a tailored quote.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-form-panel rv">
            <h3 className="contact-form-title">Send an Enquiry</h3>
            <EnquiryForm />
          </div>
          <InfoPanel />
        </div>
      </div>
    </section>
  );
}
