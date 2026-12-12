import { useRef } from 'react';
import { Row, Updates } from '../components/Common';
import lab from '../content/lab.json';
import faculty from '../content/profile.json';
import papers from '../content/publications.json';

function Hero() {
  const dialog = useRef(null);
  const suffix = ' Remediation Lab';
  return (
    <>
      <section className="hero">
        <img className="cover" src="membrane.webp" fetchPriority="high" alt="" />
        <div className="wrap hero-copy">
          <div className="eyebrow">{faculty.department} <span>SVNIT Surat</span></div>
          <h1>{lab.name.endsWith(suffix)
            ? <>{lab.name.slice(0, -suffix.length)}<br />Remediation Lab</>
            : lab.name}</h1>
          <p>{lab.intro}</p>
          <a className="cta" href="research.html">Explore research</a>
        </div>
        <button className="inspect" aria-haspopup="dialog" aria-controls="layers"
          onClick={() => dialog.current.showModal()}>
          <b aria-hidden="true">+</b> Membrane structure
        </button>
      </section>
      <dialog ref={dialog} id="layers" aria-labelledby="layer-title"
        onClick={event => {
          if (event.target === dialog.current && !event.target.matches(':hover')) dialog.current.close();
        }}>
        <form method="dialog"><button>Close</button></form>
        <h2 id="layer-title">Membrane structure</h2>
        <img src="membrane.webp" alt="Conceptual rendering of droplets above three separated porous layers" />
        <p>In a composite membrane, a thin surface layer controls which substances can pass. A porous support underneath provides mechanical strength while allowing flow.</p>
        <small>Conceptual illustration. Layer spacing and pore sizes are schematic.</small>
      </dialog>
    </>
  );
}

function FeaturedPaper({ id }) {
  const paper = papers.find(item => item.id === id);
  const title = <a href={'publications.html#' + id}>{paper.title}</a>;
  return <Row title={title} meta={paper.year + ' · ' + paper.type}>{paper.authors}</Row>;
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <section className="focus">
          <div className="section-head"><h2>Research themes</h2><a href="projects.html">Projects &amp; innovation</a></div>
          <div className="tiles">
            {lab.themes.map(theme => (
              <a key={theme.id} className="tile" href={'research.html#' + theme.id}>
                <div className="crop"><img src={theme.image} alt="" width="700" height="720" /></div>
                <h3>{theme.title}</h3><p>{theme.question}</p>
              </a>
            ))}
          </div>
        </section>
        <section className="highlight">
          <img loading="lazy" src="water.webp" alt="" />
          <div>
            <span className="label">Research highlight · 2020–2022</span>
            <h2>From seawater to fresh water</h2>
            <p>Can a water-repellent membrane separate salt from seawater using a temperature difference? An institute-funded project examined air-gap membrane distillation and the feasibility of zero liquid discharge.</p>
            <a href="projects.html#seawater">Project details</a>
          </div>
        </section>
        <section className="focus">
          <div className="section-head"><h2>Selected publications</h2><a href="publications.html">Full bibliography</a></div>
          <FeaturedPaper id="work-1e401f4df9" />
          <FeaturedPaper id="work-c8be7cf939" />
        </section>
        <div className="pair">
          <section>
            <span className="label">People</span><h2>{faculty.name}</h2>
            <p>Lead faculty · {faculty.department}</p><a href="people.html">Research team</a>
          </section>
          <section>
            <span className="label">Lab news</span><h2>News &amp; events</h2>
            <Updates /><a href="news.html">Events and opportunities</a>
          </section>
        </div>
      </div>
    </>
  );
}
