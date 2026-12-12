import { Page } from '../components/Common';
import lab from '../content/lab.json';
import papers from '../content/publications.json';

export default function Research() {
  return (
    <Page title="Research" lead="From molecular interactions in a pore to the performance of a water treatment process.">
      <div className="links">
        <a href="projects.html">Projects &amp; innovation</a>
        <a href="facilities.html">Facilities</a>
        <a href="publications.html">Publications</a>
      </div>
      {lab.themes.map(theme => (
        <section key={theme.id} className="theme" id={theme.id}>
          <img src={theme.image} alt="" loading="lazy" />
          <div>
            <span className="label">{theme.title}</span>
            <h2>{theme.question}</h2><p>{theme.description}</p>
            <p><strong>Applications</strong> · {theme.application}</p>
            <a href={'projects.html#' + theme.project}>Related project or patent</a>
            <details>
              <summary>Related publications</summary>
              {theme.papers.map(id => (
                <a key={id} href={'publications.html#' + id}>{papers.find(p => p.id === id).title}</a>
              ))}
            </details>
          </div>
        </section>
      ))}
    </Page>
  );
}
