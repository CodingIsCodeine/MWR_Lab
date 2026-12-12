import Head from 'next/head';
import { useEffect, useRef, useState } from 'react';
import lab from '../content/lab.json';
import faculty from '../content/profile.json';

const navigation = {
  index: 'Home', about: 'About', research: 'Research', people: 'People',
  facilities: 'Facilities', publications: 'Publications', news: 'News & events', contact: 'Contact',
};
const titles = {
  ...navigation, projects: 'Projects & innovation', profile: faculty.name,
  mentoring: 'Supervision archive', cv: 'Faculty CV',
};
const parents = { profile: 'people', cv: 'people', mentoring: 'people', projects: 'research' };

function Brand() {
  return (
    <a className="brand" href="index.html">
      {lab.logo ? <img src={lab.logo} alt="" width="46" /> : (
        <svg viewBox="0 0 48 46" aria-hidden="true" width="44" height="44" fill="none">
          <path d="M2 15 23 4l22 11-22 11Z" fill="#008787" />
          <path d="M2 22q10-5 21 2t22-2v6q-10 7-22 0T2 28Z" fill="#13afab" />
          <path d="M2 31q10-5 21 2t22-2v6q-10 7-22 0T2 37Z" fill="#073852" />
        </svg>
      )}
      <span>{lab.short}<small>SVNIT SURAT</small></span>
    </a>
  );
}

function Header({ page }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  useEffect(() => {
    if (!open) return;
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menu.current.focus();
      }
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header><div className="wrap bar">
      <Brand />
      <button ref={menu} className="hamburger" aria-controls="mainnav"
        aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav id="mainnav" aria-label="Main" className={open ? 'open' : ''}>
        {Object.entries(navigation).map(([slug, title]) => (
          <a key={slug} href={slug + '.html'} aria-current={page === slug ? 'page' : undefined}
            className={(parents[page] || page) === slug ? 'active' : ''}>{title}</a>
        ))}
      </nav>
    </div></header>
  );
}

function Footer() {
  return (
    <footer><div className="wrap foot">
      <div><strong>{lab.name}</strong>
        <p>{faculty.department}<br />{faculty.institute}<br />Surat, Gujarat 395007, India</p>
      </div>
      <div>
        <a href="projects.html">Projects &amp; innovation</a>
        <a href="news.html#opportunities">Opportunities</a>
        <a href="about.html#gallery">Gallery</a>
      </div>
      <div>
        <a href="people.html">Research team</a>
        <a href={faculty.directory}>SVNIT faculty directory</a>
        <a href={'mailto:' + faculty.email}>{faculty.email}</a>
      </div>
    </div></footer>
  );
}

function usePrintSections() {
  useEffect(() => {
    let closed = [];
    function expand() {
      closed = Array.from(document.querySelectorAll('details:not([open])'));
      closed.forEach(element => { element.open = true; });
    }
    function restore() {
      closed.forEach(element => { element.open = false; });
    }
    window.addEventListener('beforeprint', expand);
    window.addEventListener('afterprint', restore);
    return () => {
      window.removeEventListener('beforeprint', expand);
      window.removeEventListener('afterprint', restore);
    };
  }, []);
}

export default function App({ Component, pageProps, router }) {
  usePrintSections();
  const page = router.pathname.slice(1) || 'index';
  const title = titles[page] || 'Page unavailable';
  const description = page === 'index' ? lab.intro : title + ' · ' + lab.name + ', SVNIT Surat';
  return (
    <div className={'page-' + page}>
      <Head>
        <title>{title + ' | ' + lab.name + ' · SVNIT Surat'}</title>
        <meta name="description" content={description} />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <Header page={page} />
      <main id="main"><Component {...pageProps} /></main>
      <Footer />
    </div>
  );
}
