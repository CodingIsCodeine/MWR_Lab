import { useRef, useState } from 'react';
import { Row, Updates } from '../components/Common';

import lab from '../content/lab.json';
import faculty from '../content/profile.json';
import papers from '../content/publications.json';


/* ==============================
   HERO SECTION
================================ */

function Hero() {
  const dialog = useRef(null);
  const suffix = ' Remediation Lab';

  return (
    <>
      <section className="hero">

        <img
          className="cover"
          src="membrane.webp"
          alt=""
          fetchPriority="high"
        />

        <div className="wrap hero-copy">

          <div className="eyebrow">
            {faculty.department}
            <span>{faculty.short}</span>
          </div>

          <h1>
            {lab.name.endsWith(suffix) ? (
              <>
                {lab.name.slice(0, -suffix.length)}{' '}
                <span>{suffix.trim()}</span>
              </>
            ) : (
              lab.name
            )}
          </h1>

          <p>{lab.intro}</p>

          <a className="cta" href="#themes">
            Explore research
            <span aria-hidden="true">↓</span>
          </a>

        </div>

        <button
          className="inspect"
          aria-haspopup="dialog"
          aria-controls="layers"
          onClick={() => dialog.current.showModal()}
        >
          <b aria-hidden="true">+</b>
          Membrane structure
        </button>

      </section>


      {/* Membrane illustration dialog */}

      <dialog
        ref={dialog}
        id="layers"
        aria-labelledby="layer-title"
        onClick={e => {
          if (
            e.target === e.currentTarget &&
            !e.currentTarget.matches(':hover')
          ) {
            dialog.current.close();
          }
        }}
      >

        <form method="dialog">
          <button>Close</button>
        </form>

        <h2 id="layer-title">
          Membrane structure
        </h2>

        <img
          src="membrane.webp"
          alt="Droplets above three separated porous layers"
        />

        <p>
          In a composite membrane, a thin surface layer
          controls which substances can pass. A porous
          support underneath provides mechanical strength
          while allowing flow.
        </p>

        <small>
          Conceptual illustration. Layer spacing and pore
          sizes are schematic.
        </small>

      </dialog>
    </>
  );
}


/* ==============================
   INTERACTIVE RESEARCH EXPLORER
================================ */

function ResearchThemes() {
  const [selected, setSelected] = useState(0);

  const theme = lab.themes[selected];

  if (!theme) return null;

  return (
    <section
      className="focus explorer"
      id="themes"
      aria-labelledby="themes-title"
    >

      {/* Research theme selector */}

      <div>

        <h2 id="themes-title">
          Research themes
        </h2>

        <div
          className="choices"
          role="group"
          aria-label="Select a research theme"
        >

          {lab.themes.map((item, i) => (

            <button
              key={item.id}
              aria-pressed={selected === i}
              aria-controls="preview"
              onClick={() => setSelected(i)}
            >

              <small aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </small>

              {item.title}

              <span aria-hidden="true">→</span>

            </button>

          ))}

        </div>

        <a href="research.html">
          All research
        </a>

        <a href="projects.html">
          Projects &amp; innovation
        </a>

      </div>


      {/* Animated research preview */}

      <div
        id="preview"
        aria-live="polite"
        aria-atomic="true"
      >

        <a
          className="study"
          key={theme.id}
          href={'research.html#' + theme.id}
        >

          <img
            src={theme.image}
            alt=""
          />

          <div>

            <span className="label">
              {theme.title}
            </span>

            <h3>
              {theme.question}
            </h3>

            <span className="read">
              Explore theme
              <span aria-hidden="true">→</span>
            </span>

          </div>

        </a>

      </div>

    </section>
  );
}


/* ==============================
   FEATURED PUBLICATIONS
================================ */

function FeaturedPaper({ id }) {
  const paper = papers.find(item => item.id === id);

  if (!paper) return null;

  const title = (
    <a href={'publications.html#' + id}>
      {paper.title}
    </a>
  );

  return (
    <Row
      title={title}
      meta={paper.year + ' · ' + paper.type}
    >
      {paper.authors}
    </Row>
  );
}


/* ==============================
   HOMEPAGE
================================ */

export default function Home() {
  return (
    <>
      <Hero />

      <div className="wrap">

        <ResearchThemes />


        {/* Research highlight */}

        <section className="highlight">

          <img
            loading="lazy"
            src="water.webp"
            alt=""
          />

          <div>

            <span className="label">
              Research highlight · 2020–2022
            </span>

            <h2>
              From seawater to fresh water
            </h2>

            <p>
              Can a water-repellent membrane separate
              salt from seawater using a temperature
              difference? An institute-funded project
              examined air-gap membrane distillation
              and the feasibility of zero liquid discharge.
            </p>

            <a href="projects.html#seawater">
              Project details
            </a>

          </div>

        </section>


        {/* Selected publications */}

        <section className="focus">

          <div className="section-head">

            <h2>
              Selected publications
            </h2>

            <a href="publications.html">
              Full bibliography
            </a>

          </div>

          <FeaturedPaper id="work-1e401f4df9" />
          <FeaturedPaper id="work-c8be7cf939" />

        </section>


        {/* People and news */}

        <div className="pair">

          <section>

            <span className="label">
              People
            </span>

            <h2>{faculty.name}</h2>

            <p>
              Lead faculty · {faculty.department}
            </p>

            <a href="people.html">
              Research team
            </a>

          </section>

          <section>

            <span className="label">
              Lab news
            </span>

            <h2>
              News &amp; events
            </h2>

            <Updates />

            <a href="news.html">
              Events and opportunities
            </a>

          </section>

        </div>

      </div>
    </>
  );
}