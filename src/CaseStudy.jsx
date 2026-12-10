import React from 'react';
import { CASE_STUDIES } from './config.json';
import Contact from './Contact';
import NotFound from './NotFound';
import './CaseStudy.css';

const CaseStudy = ({ slug }) => {
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return <NotFound />;

  const {
    company,
    title,
    summary,
    context,
    ownership,
    approach,
    consideration,
    evidenceTitle,
    evidence,
    outcomes,
    diagram,
    tags
  } = study;

  return (
    <main className="portfolio" id="main-content" tabIndex={-1}>
      <article>
        <header className="case-hero">
          <div className="portfolio-section">
            <a className="back-link" href="/#engineering-impact">
              <span aria-hidden="true">&larr; </span>All engineering work
            </a>
            <p className="eyebrow">{company} / Engineering case study</p>
            <h1>{title}</h1>
            <p className="case-summary">{summary}</p>
            <ul className="tag-list" aria-label="Areas of work">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </header>

        <div className="portfolio-section case-body">
          <div>
            <section className="case-section" aria-labelledby="problem-heading">
              <p className="eyebrow">01 / Context</p>
              <h2 id="problem-heading">The engineering problem</h2>
              <p>{context}</p>
            </section>
            <section className="case-section" aria-labelledby="role-heading">
              <p className="eyebrow">02 / Ownership</p>
              <h2 id="role-heading">My contribution and scope</h2>
              <p>{ownership}</p>
            </section>
            <section
              className="case-section"
              aria-labelledby="approach-heading"
            >
              <p className="eyebrow">03 / Approach</p>
              <h2 id="approach-heading">How I approached the work</h2>
              {approach.map(({ title: stepTitle, description }) => (
                <div className="approach-step" key={stepTitle}>
                  <h3>{stepTitle}</h3>
                  <p>{description}</p>
                </div>
              ))}
              <div className="engineering-note">
                <h3>Engineering considerations</h3>
                <p>{consideration}</p>
              </div>
            </section>
            <section
              className="case-section"
              aria-labelledby="evidence-heading"
            >
              <p className="eyebrow">04 / Evidence</p>
              <h2 id="evidence-heading">{evidenceTitle}</h2>
              <p>{evidence}</p>
            </section>
          </div>

          <aside className="case-outcomes" aria-labelledby="outcomes-heading">
            <p className="eyebrow">Delivered work</p>
            <h2 id="outcomes-heading">What this delivered</h2>
            <ul className="contribution-list">
              {outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <p className="publication-note">
              A public-safe account of my contributions. Proprietary code,
              internal implementation details, and unpublished measurements are
              omitted.
            </p>
          </aside>

          <figure className="system-diagram">
            <h2>{diagram.title}</h2>
            {diagram.flows.map((flow) => (
              <ol
                className="diagram-flow"
                key={flow[0]}
                style={{ '--flow-steps': flow.length }}
              >
                {flow.map((step, index) => (
                  <li key={step}>
                    <span className="diagram-node">{step}</span>
                    {index < flow.length - 1 && (
                      <span className="flow-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            ))}
            <figcaption>
              Conceptual illustration of the documented contributions. Internal
              production architecture is omitted.
            </figcaption>
          </figure>

          <nav className="related-studies" aria-label="Other case studies">
            <h2>More engineering work</h2>
            {CASE_STUDIES.filter((item) => item.slug !== slug).map((item) => (
              <a key={item.slug} href={`/work/${item.slug}/`}>
                <span>{item.company}</span>
                {item.title}
                <span aria-hidden="true"> &rarr;</span>
              </a>
            ))}
          </nav>
        </div>
      </article>
      <Contact />
    </main>
  );
};

export default CaseStudy;
