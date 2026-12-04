import { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

/**
 * Accessible contact form (/contact) with explicitly paired <label> and form controls.
 */
export function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    setSubmittedPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    });
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="page page--contact">
      <section className="page-header">
        <p className="eyebrow">Get in Touch</p>
        <h1>Contact the Atmos Almanac Team</h1>
        <p className="lead">
          Have feedback on city coverage, forecast accuracy, or accessibility? Send us a note
          using the form below.
        </p>
      </section>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submittedPayload && (
            <div className="form-status form-status--success" role="status">
              <strong>Message received.</strong> Thanks, {submittedPayload.name}. We will reply to{' '}
              <span>{submittedPayload.email}</span> shortly.
            </div>
          )}

          <div className="form-field">
            <label htmlFor="contact-name" className="form-field__label">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="form-field__input"
              placeholder="Ada Lovelace"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              required
            />
            {errors.name && (
              <p id="contact-name-error" className="form-field__error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="form-field__label">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="form-field__input"
              placeholder="ada@example.com"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              required
            />
            {errors.email && (
              <p id="contact-email-error" className="form-field__error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message" className="form-field__label">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              className="form-field__textarea"
              placeholder="Tell us what city or weather metric you'd like to see next..."
              value={formData.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
            />
            {errors.message && (
              <p id="contact-message-error" className="form-field__error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Send Message
          </button>
        </form>

        <aside className="contact-info">
          <h2>Direct Channels</h2>
          <p>
            All form fields are paired with explicit <code>&lt;label&gt;</code> elements, keyboard
            focus rings, and live status announcements for screen readers.
          </p>
          <dl className="contact-info__list">
            <div>
              <dt>Support Hours</dt>
              <dd>Monday – Friday, 09:00 – 18:00 UTC</dd>
            </div>
            <div>
              <dt>Data Source</dt>
              <dd>Open-Meteo Global Forecast Network</dd>
            </div>
            <div>
              <dt>Response Target</dt>
              <dd>Within 1 business day</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
