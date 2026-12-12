import { Page, Photo } from '../components/Common';
import lab from '../content/lab.json';

const placeholder = {
  name: 'Add instrument name here',
  purpose: 'Add verified purpose and operating capabilities here.',
  techniques: 'Add methods here',
  applications: 'Add research applications here',
};

export default function Facilities() {
  const inventory = lab.facilities.length ? lab.facilities : [placeholder];
  return (
    <Page title="Facilities & equipment" lead="Laboratory instrumentation, experimental techniques and their applications.">
      {inventory.map(item => (
        <article className="theme" key={item.name}>
          <Photo file={item.photo} alt={item.name} />
          <div>
            <span className="label">Instrument</span>
            <h2>{item.name}</h2><p>{item.purpose}</p>
            <p><strong>Techniques</strong> · {item.techniques}</p>
            <p><strong>Applications</strong> · {item.applications}</p>
          </div>
        </article>
      ))}
      <a href="contact.html">Facilities enquiries</a>
    </Page>
  );
}
