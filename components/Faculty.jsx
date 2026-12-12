import { Fragment } from 'react';
import { Fold, List, Photo, Row } from './Common';
import lab from '../content/lab.json';
import faculty from '../content/profile.json';
import service from '../content/service.json';
import students from '../content/students.json';

export function LeadFaculty() {
  return (
    <article className="person">
      <Photo file={lab.portrait} alt={faculty.name} />
      <div>
        <span className="label">Lead faculty</span>
        <h2>{faculty.name}</h2><p>{faculty.role} · {faculty.department}</p>
        <p>{faculty.bio}</p>
        <div className="links">
          <a href="profile.html">Academic profile</a>
          <a href={faculty.scholar}>Google Scholar</a>
          <a href={'mailto:' + faculty.email}>Email</a>
        </div>
      </div>
    </article>
  );
}

function Timeline({ entries }) {
  return entries.map(([date, title, text]) =>
    <Row key={date + title} meta={date} title={title}>{text}</Row>
  );
}

export function Profile() {
  return (
    <>
      <h2>Appointments</h2>
      <Timeline entries={faculty.appointments} />
      <h2>Education</h2>
      <div className="degrees">
        {faculty.education.map(course => (
          <article className="degree" key={course.degree}>
            <div className="emblem">
              {course.logo ? <img src={course.logo} alt="" width="64" height="64" loading="lazy" />
                : <span>add image here</span>}
            </div>
            <div><span className="label">{course.year}</span>
              <h3>{course.degree}</h3><p>{course.institution}</p>
            </div>
          </article>
        ))}
      </div>
      <section id="recognition">
        <h2>Awards and recognition</h2><Timeline entries={faculty.recognition} />
      </section>
      <h2>Editorial work</h2><List items={faculty.editorial} />
      <h2>Professional service</h2>
      <Fold title="Professional memberships" items={faculty.memberships} />
      {Object.entries(service).filter(([title]) => title !== 'Lectures and session chairs')
        .map(([title, items]) => <Fold key={title} title={title} items={items} />)}
    </>
  );
}

export const archiveNote = 'Historical supervision records from the faculty CV. “Ongoing” reflects the status when recorded. These entries do not establish current lab membership.';

export function Mentoring() {
  const groups = [...new Set(students.map(student => student.group))];
  return groups.map(group => (
    <Fragment key={group}>
      <h2>{group}</h2>
      {students.filter(student => student.group === group).map(student => {
        const [name, year] = student.name.split(/, Year[: ]*/);
        const id = name === 'Mr. A. Sushvanth Reddy' ? 'student-reddy' : undefined;
        return (
          <Row key={name} id={id} title={name} meta={year || 'Supervision'}>
            {student.title && student.title + ' · '}Supervisors: {student.supervisors}
          </Row>
        );
      })}
    </Fragment>
  ));
}
