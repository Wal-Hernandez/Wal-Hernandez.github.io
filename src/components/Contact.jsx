
import { useState } from "react";
import "./Contact.css";

function Contact({ content }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${content.email}`;
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-content">
        <span className="contact-label">{content.label}</span>

        <h2>{content.title}</h2>
        <p className="contact-description">{content.description}</p>

        <div className="contact-email">
          <div>
            <span className="contact-email-label">{content.emailLabel}</span>
            <span className="contact-email-address">{content.email}</span>
          </div>

          <button onClick={copyEmail} aria-label={content.copyLabel}>
            {copied ? content.copiedLabel : content.copyLabel}
            <span>{copied ? "✓" : "↗"}</span>
          </button>
        </div>

        <div className="contact-actions">
          <a
            href={`mailto:${content.email}?subject=${encodeURIComponent(content.emailSubject)}`}
            className="contact-primary-button"
          >
            {content.sendEmailLabel}
            <span>↗</span>
          </a>

          <a href={content.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn <span>↗</span>
          </a>

          <a href={content.githubUrl} target="_blank" rel="noreferrer">
            GitHub <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
