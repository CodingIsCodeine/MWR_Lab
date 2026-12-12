import { Fold, Page, Panel, Updates } from '../components/Common';
import lab from '../content/lab.json';
import service from '../content/service.json';

export default function News() {
  return (
    <Page title="News & events" lead="Laboratory announcements, academic events and research opportunities.">
      <Panel title="News & workshops"><Updates /></Panel>
      <div id="opportunities">
        <Panel title="Opportunities">
          <Updates items={lab.opportunities} empty="Add confirmed positions, eligibility and application dates here." />
          <a href="contact.html">Student and collaboration enquiries</a>
        </Panel>
      </div>
      <h2>Faculty activity archive</h2>
      {Object.entries(service).slice(0, 3).map(([title, items]) => <Fold key={title} title={title} items={items} />)}
    </Page>
  );
}
