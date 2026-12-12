import { useRef, useState } from 'react';
import papers from '../content/publications.json';

const years = [...new Set(papers.map(paper => paper.year))].sort().reverse();
const types = [...new Set(papers.map(paper => paper.type))].sort();

function Paper({ paper }) {
  const { id, authors, type, title, details, doi } = paper;
  return (
    <article className="paper" id={id}>
      <span className="label">{type}</span>
      <h3>{title}</h3>
      <p>{authors.split(/(Sarita Kalla)/).map((part, index) =>
        part === 'Sarita Kalla' ? <strong key={index}>{part}</strong> : part
      )}</p>
      <small>{details}</small>{' '}
      {doi && <a href={'https://doi.org/' + doi} className="doi">DOI</a>}
    </article>
  );
}

function SelectFilter({ id, label, options, value, onChange }) {
  return (
    <label>{label}
      <select id={id} value={value} onChange={event => onChange(event.target.value)}>
        <option value="">All {label.toLowerCase()}s</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function Bibliography({ searchable = false }) {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [kind, setKind] = useState('');
  const search = useRef(null);
  const term = query.trim().toLowerCase();
  const matches = papers.filter(paper =>
    (!year || year === (paper.year || 'Undated')) &&
    (!kind || kind === paper.type) &&
    [paper.title, paper.type, paper.authors, paper.details, paper.doi].some(text =>
      text.toLowerCase().includes(term)
    )
  );

  function reset() {
    setQuery('');
    setYear('');
    setKind('');
    search.current.focus();
  }

  return (
    <>
      {searchable && <>
        <div className="filters">
          <label>Search publications
            <input ref={search} type="search" id="query" placeholder="Title, author or venue"
              value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <SelectFilter id="year" label="Year" options={years.map(y => y || 'Undated')} value={year} onChange={setYear} />
          <SelectFilter id="kind" label="Type" options={types} value={kind} onChange={setKind} />
          <button id="reset" onClick={reset}>Reset</button>
        </div>
        <p id="count" aria-live="polite">{matches.length
          ? matches.length + ' of ' + papers.length + ' records'
          : 'No matching records. Try another search or reset the filters.'}</p>
      </>}
      {years.map(group => {
        const rows = matches.filter(paper => paper.year === group);
        if (!rows.length) return null;
        return (
          <section className="year" key={group}>
            <h2>{group || 'Undated / accepted'}</h2>
            <div>{rows.map(paper => <Paper key={paper.id} paper={paper} />)}</div>
          </section>
        );
      })}
    </>
  );
}
