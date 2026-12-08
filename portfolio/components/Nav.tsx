'use client';
import { useEffect, useState } from 'react';

const links = ['experience', 'projects', 'skills', 'education', 'contact'];

export default function Nav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const current = atEnd
        ? links[links.length - 1]
        : [...links].reverse().find((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActive(current ?? '');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="nav">
      <div className="wrap">
        <a href="#top" className="brand">BSN</a>
        <ul>
          {links.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''}>{id}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
