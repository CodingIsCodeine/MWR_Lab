import { Page } from '../components/Common';
import { Profile } from '../components/Faculty';
import faculty from '../content/profile.json';

export default function FacultyProfile() {
  return (
    <Page title={faculty.name} lead={faculty.bio}>
      <a href="cv.html">Printable faculty CV</a>
      <Profile />
    </Page>
  );
}
