import { Page } from '../components/Common';
import { Mentoring, archiveNote } from '../components/Faculty';

export default function Archive() {
  return <Page title="Supervision archive" lead={archiveNote}><Mentoring /></Page>;
}
