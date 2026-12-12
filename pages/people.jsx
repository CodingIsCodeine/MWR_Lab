import { Page, Panel, Photo } from '../components/Common';
import { LeadFaculty } from '../components/Faculty';
import lab from '../content/lab.json';

export default function People() {
  return (
    <Page title="People" lead={'Research leadership and members of the ' + lab.name + '.'}>
      <LeadFaculty />
      <Panel title="Research team">
        {lab.members.length === 0 && <p className="pending">Add verified researcher names, roles, interests and photographs here.</p>}
        {lab.members.map(member => (
          <article key={member.name} className="person">
            <Photo file={member.photo} alt={member.name} />
            <div><span className="label">{member.role}</span>
              <h3>{member.name}</h3><p>{member.research}</p>
            </div>
          </article>
        ))}
      </Panel>
      <Panel title="Academic supervision">
        <p>The faculty supervision archive lists doctoral and master’s research recorded in Dr. Kalla’s CV. Current laboratory affiliation requires separate confirmation.</p>
        <a href="mentoring.html">Supervision archive</a>
      </Panel>
    </Page>
  );
}
