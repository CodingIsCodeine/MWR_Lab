import lab from '../content/lab.json';

export function Page({ title, lead, children }) {
  return (
    <>
      <section className="mast"><div className="wrap">
        <span className="label">{lab.short} / SVNIT Surat</span>
        <h1>{title}</h1><p>{lead}</p>
      </div></section>
      <div className="wrap inner">{children}</div>
    </>
  );
}

export function Panel({ title, children }) {
  return <section className="split"><h2>{title}</h2><div>{children}</div></section>;
}

export function Row({ id, meta, title, children }) {
  return (
    <article className="row" id={id}>
      <small>{meta}</small><div><h3>{title}</h3><p>{children}</p></div>
    </article>
  );
}

export function List({ items }) {
  return <ul className="recordlist">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function Fold({ title, items }) {
  return (
    <details>
      <summary>{title} <small>{items.length}</small></summary>
      <List items={items} />
    </details>
  );
}

export function Photo({ file, alt }) {
  if (file) return <img className="photo" src={file} alt={alt} loading="lazy" />;
  return <div className="placeholder" role="img" aria-label={alt + ' pending'}><span>add image here</span></div>;
}

export function Updates({ items = lab.news, empty = 'Add verified lab announcements, workshops and event dates here.' }) {
  if (!items.length) return <p className="pending">{empty}</p>;
  return items.map(item => (
    <Row key={item.date + item.title} meta={item.date} title={item.title}>{item.description}</Row>
  ));
}
