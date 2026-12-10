import React, { useRef } from 'react';
import './AboutMe.css';

import {
  DISPLAYNAME,
  GITUSER,
  EMAIL,
  LINKEDIN,
  STACKOVERFLOW,
  HACKERRANK,
  KAGGLE,
  RESEARCHGATE,
  PROFILE,
  IMPACT,
  EXPERTISE,
  EXPERIENCE,
  EDUCATION,
  ACHIEVEMENTS
} from 'config.json';

const AboutMe = () => {
  const impactRef = useRef(null);
  const github = `https://github.com/${GITUSER}`;

  const showImpact = () => {
    impactRef.current.scrollIntoView({ block: 'start' });
    impactRef.current.focus({ preventScroll: true });
  };

  return (
    <main className="portfolio">
      <section className="hero" aria-labelledby="profile-name">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">{PROFILE.role}</p>
            <h1 id="profile-name">{DISPLAYNAME}</h1>
            <p className="hero-headline">{PROFILE.headline}</p>
            <p className="hero-summary">{PROFILE.summary}</p>
            <p className="hero-focus">{PROFILE.currentFocus}</p>
            <div className="hero-actions">
              <button className="button" type="button" onClick={showImpact}>
                Explore my work
              </button>
              <a className="button button-secondary" href={`mailto:${EMAIL}`}>
                Get in touch
              </a>
            </div>
            <div className="profile-links">
              <a href={LINKEDIN}>LinkedIn</a>
              <a href={github}>GitHub</a>
            </div>
          </div>
          <aside className="focus-panel" aria-labelledby="focus-heading">
            <p className="eyebrow">Current focus</p>
            <h2 id="focus-heading">Reliable change in complex systems.</h2>
            <ul>
              {PROFILE.focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="company-strip">
          <p>Engineering experience</p>
          <ul aria-label="Companies">
            {EXPERIENCE.map(({ company, url }) => (
              <li key={company}>
                {url ? <a href={url}>{company}</a> : <span>{company}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="portfolio-section"
        id="engineering-impact"
        ref={impactRef}
        tabIndex={-1}
        aria-labelledby="impact-heading"
      >
        <p className="eyebrow">Selected engineering impact</p>
        <h2 id="impact-heading">Production systems. Practical outcomes.</h2>
        <p className="section-intro">
          Work spanning search modernization, evaluation infrastructure, shared
          backend services, and database performance.
        </p>
        <div className="impact-grid">
          {IMPACT.map(({ company, title, summary, contributions, tags }) => (
            <article className="impact-card" key={title}>
              <p className="card-company">{company}</p>
              <h3>{title}</h3>
              <p className="card-summary">{summary}</p>
              <ul className="contribution-list">
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
              <ul className="tag-list" aria-label="Areas of work">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        className="expertise-section"
        aria-labelledby="expertise-heading"
      >
        <div className="portfolio-section">
          <p className="eyebrow">Technical expertise</p>
          <h2 id="expertise-heading">Depth across the systems stack.</h2>
          <div className="expertise-grid">
            {EXPERTISE.map(({ title, description, technologies }) => (
              <article className="expertise-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tag-list" aria-label="Technologies">
                  {technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="portfolio-section career-section"
        aria-labelledby="career-heading"
      >
        <div>
          <p className="eyebrow">Career</p>
          <h2 id="career-heading">A foundation in systems engineering.</h2>
          <ol className="career-list">
            {EXPERIENCE.map(({ company, url, role, period, focus }) => (
              <li key={company}>
                <p className="career-period">{period}</p>
                <h3>{url ? <a href={url}>{company}</a> : company}</h3>
                <p className="career-role">{role}</p>
                <p>{focus}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside
          className="background-panel"
          aria-labelledby="background-heading"
        >
          <h3 id="background-heading">Education & foundations</h3>
          <p className="education-name">{EDUCATION.institution}</p>
          <p>{EDUCATION.qualification}</p>
          <p className="career-period">{EDUCATION.period}</p>
          <h4>Selected achievements</h4>
          <ul className="contribution-list">
            {ACHIEVEMENTS.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="portfolio-section">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">
            Connect about search, systems, and engineering.
          </h2>
          <div className="contact-links">
            <a className="button" href={`mailto:${EMAIL}`}>
              Email me
            </a>
            <a href={LINKEDIN}>LinkedIn</a>
            <a href={github}>GitHub</a>
          </div>
          <div className="elsewhere-links" aria-label="Other profiles">
            <span>Elsewhere</span>
            <a href={STACKOVERFLOW}>Stack Overflow</a>
            <a href={HACKERRANK}>HackerRank</a>
            <a href={KAGGLE}>Kaggle</a>
            <a href={RESEARCHGATE}>ResearchGate</a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutMe;
