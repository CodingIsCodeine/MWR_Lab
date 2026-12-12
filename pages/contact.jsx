import { Page, Panel } from '../components/Common';
import lab from '../content/lab.json';
import faculty from '../content/profile.json';

export default function Contact() {
  return (
    <Page title="Contact" lead="For research collaborations, student enquiries and questions about laboratory facilities, contact the lead faculty member.">
      <Panel title="Faculty contact">
        <h3>{faculty.name}</h3><p>{faculty.role}</p>
        <a href={'mailto:' + faculty.email}>{faculty.email}</a>
        <p>Office · <a href="tel:+912612201660">{faculty.phone}</a></p>
      </Panel>
      <Panel title="Address">
        <p>{lab.name}<br />{faculty.department}<br />{faculty.institute}<br />Surat, Gujarat 395007, India</p>
        <div className="links">
          <a href={faculty.directory}>Faculty directory</a>
          <a href={faculty.scholar}>Google Scholar</a>
        </div>
      </Panel>
    </Page>
  );
}
