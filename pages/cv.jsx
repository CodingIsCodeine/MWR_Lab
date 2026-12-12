import { Page } from '../components/Common';
import { Profile, Mentoring, archiveNote } from '../components/Faculty';
import Projects from '../components/Projects';
import { Bibliography } from '../components/Publications';
import faculty from '../content/profile.json';

export default function CV() {
  const lead = [faculty.role, faculty.department, 'SVNIT Surat', faculty.email].join(' · ');
  return (
    <Page title={faculty.name} lead={lead}>
      <button onClick={() => window.print()}>Print / Save as PDF</button>
      <Profile />
      <h2>Projects and intellectual property</h2><Projects />
      <h2>Supervision</h2><p>{archiveNote}</p><Mentoring />
      <h2>Publications</h2><Bibliography />
    </Page>
  );
}
