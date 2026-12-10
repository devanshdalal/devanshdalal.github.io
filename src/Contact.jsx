import React from 'react';
import {
  DISPLAYNAME,
  EMAIL,
  GITUSER,
  LINKEDIN,
  STACKOVERFLOW
} from './config.json';

const Contact = () => (
  <section
    className="contact-section"
    id="contact"
    tabIndex={-1}
    aria-labelledby="contact-heading"
  >
    <div className="portfolio-section">
      <p className="eyebrow">Contact</p>
      <h2 id="contact-heading">Let's talk search, systems, and engineering.</h2>
      <p className="contact-intro">
        For a fuller professional background, you can request my resume by
        email.
      </p>
      <div className="contact-links">
        <a className="button" href={`mailto:${EMAIL}`}>
          Email me
        </a>
        <a href={LINKEDIN}>LinkedIn</a>
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(
            `Resume request - ${DISPLAYNAME}`
          )}`}
        >
          Resume on request
        </a>
        <a href={`https://github.com/${GITUSER}`}>GitHub</a>
      </div>
      <div className="elsewhere-links">
        <a href={STACKOVERFLOW}>Stack Overflow</a>
        <a href="/projects/">Browse public repositories</a>
      </div>
    </div>
  </section>
);

export default Contact;
