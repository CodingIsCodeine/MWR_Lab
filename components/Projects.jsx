import { List, Photo, Row } from './Common';
import research from '../content/research.json';

export default function Projects() {
  return (
    <>
      {research.projects.map(([key, meta, title, description]) => {
        const image = research.project_images[key];
        return (
          <article className="theme" key={key} id={key}>
            {image ? <Photo file={image.file} alt={image.alt || title} /> : <img src="water.webp" alt="" />}
            <div><span className="label">{meta}</span><h2>{title}</h2><p>{description}</p></div>
          </article>
        );
      })}
      <h2>Granted Indian patents</h2>
      {research.patents.map(([number, registration, date, title]) => (
        <Row key={number} id={'patent-' + number} meta={date}
          title={number === '605308' ? 'Patent 605308 · Full title pending confirmation' : title}>
          Patent {number} · Registration {registration}
        </Row>
      ))}
      <h2>Filed applications</h2>
      {research.applications.map(([number, date, title]) => (
        <Row key={number} id={'application-' + number} meta={date} title={title}>Application {number}</Row>
      ))}
      <h2>Registered designs</h2><List items={research.designs} />
    </>
  );
}
