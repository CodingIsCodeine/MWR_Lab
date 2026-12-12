import { Page, Panel, Photo } from '../components/Common';
import { LeadFaculty } from '../components/Faculty';
import lab from '../content/lab.json';
import faculty from '../content/profile.json';

export default function About() {
  const lead = lab.name + ' · ' + faculty.department + ', ' + faculty.institute + ', Surat, India.';
  return (
    <Page title="About the lab" lead={lead}>
      <Panel title="Research approach">
        <p>What controls the passage of water through a membrane? How can a material capture one pollutant in a complex mixture? These questions connect the design of porous materials to the treatment of seawater and wastewater.</p>
        <p>Experiments reveal how a separation changes with the feed and operating conditions. Process models help interpret these measurements and compare possible designs.</p>
        <a href="research.html">Research themes</a>
      </Panel>
      <Panel title="Mission"><p className="pending">{lab.mission}</p></Panel>
      <LeadFaculty />
      <section id="gallery"><h2>Laboratory gallery</h2>
        <Photo file={lab.groupPhoto} alt="Laboratory group photograph" />
      </section>
    </Page>
  );
}
