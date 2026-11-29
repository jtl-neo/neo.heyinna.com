import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
import { scrollToId } from '../utils/format';

const sections = [
    { id: 'work', label: '作品' },
    { id: 'about', label: '關於' },
    { id: 'experience', label: '經歷' },
    { id: 'skills', label: '技能' },
    { id: 'contact', label: '聯絡' },
];

export default function Navbar() {
    const location = useLocation();
    const headerRef = useRef<HTMLElement>(null);
    const [openPath, setOpenPath] = useState<string | null>(null);
    const menuOpen = openPath === location.pathname;
    const onHome = location.pathname === '/';

    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;
        const onScroll = () => {
            header.classList.toggle('is-stuck', window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpenPath(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [menuOpen]);

    useEffect(() => {
        const main = document.querySelector('main');
        const footer = document.querySelector('.site-footer');
        if (!menuOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        main?.setAttribute('inert', '');
        footer?.setAttribute('inert', '');
        return () => {
            document.body.style.overflow = previousOverflow;
            main?.removeAttribute('inert');
            footer?.removeAttribute('inert');
        };
    }, [menuOpen]);

    useEffect(() => {
        const media = window.matchMedia('(min-width: 900px)');
        const onChange = () => {
            if (media.matches) setOpenPath(null);
        };
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    const close = () => setOpenPath(null);
    const headerClass = [
        'site-header',
        menuOpen ? 'is-menu' : '',
    ].filter(Boolean).join(' ');

    return (
        <header className={headerClass} ref={headerRef}>
            <div className="wrap">
                <div className="header-bar">
                    <Link to="/" className="brand" onClick={close}>
                        <span>{profile.name.zh}</span>
                        <span className="brand-en" lang="en">{profile.name.en}</span>
                    </Link>
                    <button
                        type="button"
                        className="nav-toggle"
                        aria-expanded={menuOpen}
                        aria-controls="site-nav"
                        onClick={() => setOpenPath(menuOpen ? null : location.pathname)}
                    >
                        {menuOpen ? '關閉' : '選單'}
                    </button>
                    <nav id="site-nav" className={`nav-panel${menuOpen ? ' is-open' : ''}`} aria-label="主要">
                        {sections.map((section) =>
                            onHome ? (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        close();
                                        scrollToId(section.id);
                                    }}
                                >
                                    {section.label}
                                </a>
                            ) : (
                                <Link
                                    key={section.id}
                                    to="/"
                                    state={{ scrollTo: section.id }}
                                    onClick={close}
                                >
                                    {section.label}
                                </Link>
                            ),
                        )}
                        <Link
                            to="/projects"
                            aria-current={location.pathname.startsWith('/projects') ? 'page' : undefined}
                            onClick={close}
                        >
                            全部作品
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}
