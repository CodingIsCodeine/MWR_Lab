import { Page } from '../components/Common';
import { Bibliography } from '../components/Publications';
import faculty from '../content/profile.json';

export default function Publications() {
  return (
    <Page title="Publications" lead="Dr. Sarita Kalla’s bibliography, including co-authored work across institutions and conference contributions.">
      <a href={faculty.scholar}>Google Scholar</a>
      <Bibliography searchable />
    </Page>
  );
}
