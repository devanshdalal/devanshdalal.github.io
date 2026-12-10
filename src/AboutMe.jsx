import React from 'react';
import './AboutMe.css';
import Contact from './Contact';

import {
  DISPLAYNAME,
  GITUSER,
  LINKEDIN,
  PROFILE,
  CASE_STUDIES,
  EXPERTISE,
  EXPERIENCE,
  EDUCATION,
  ACHIEVEMENTS
} from 'config.json';

const AboutMe = () => {
  const github = `https://github.com/${GITUSER}`;

  return (
    <main className="portfolio" id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="profile-name">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">{PROFILE.role}</p>
            <h1 id="profile-name">{DISPLAYNAME}</h1>
            <p className="hero-headline">{PROFILE.headline}</p>
            <p className="hero-summary">{PROFILE.summary}</p>
            <p className="hero-focus">{PROFILE.currentFocus}</p>
            <div className="hero-actions">
              <a className="button" href="#engineering-impact">
                Explore my work
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="profile-links">
              <a href={LINKEDIN}>LinkedIn</a>
              <a href={github}>GitHub</a>
            </div>
          </div>
          <aside className="focus-panel" aria-labelledby="focus-heading">
            <p className="eyebrow">The career through-line</p>
            <h2 id="focus-heading">Reliable change in complex systems.</h2>
            <ul>
              {PROFILE.careerThread.map(({ title, description }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </li>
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
        tabIndex={-1}
        aria-labelledby="impact-heading"
      >
        <p className="eyebrow">Selected engineering work</p>
        <h2 id="impact-heading">The work behind the job titles.</h2>
        <p className="section-intro">
          Three case studies on changing behavior safely, building shared
          infrastructure, and improving data systems.
        </p>
        <div className="impact-grid">
          {CASE_STUDIES.map(({ slug, company, title, summary, outcome }) => (
            <article className="impact-card" key={title}>
              <p className="card-company">{company}</p>
              <h3>{title}</h3>
              <p className="card-summary">{summary}</p>
              <p className="card-outcome">
                <strong>Contribution:</strong> {outcome}
              </p>
              <a className="case-link" href={`/work/${slug}/`}>
                Read case study<span className="sr-only">: {title}</span>
                <span aria-hidden="true"> &rarr;</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className="portfolio-section career-section"
        id="experience"
        tabIndex={-1}
        aria-labelledby="career-heading"
      >
        <div>
          <p className="eyebrow">Career</p>
          <h2 id="career-heading">A foundation in systems engineering.</h2>
          <p className="section-intro">{PROFILE.careerStory}</p>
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
      <Contact />
    </main>
  );
};

export default AboutMe;
