import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, type Project } from '../data/projects';
import InlineList from '../components/InlineList';
import { displayDate, publicUrl, titleText } from '../utils/format';

const filters: { id: string; label: string; test: (project: Project) => boolean }[] = [
    { id: 'all', label: '全部', test: () => true },
    {
        id: 'systems',
        label: '物聯與控制',
        test: (project) =>
            project.tags.some((tag) =>
                ['IoT', 'MQTT', 'ModbusTCP', 'ESP32', 'FullStack'].includes(tag),
            ),
    },
    {
        id: 'interactive',
        label: '互動裝置',
        test: (project) =>
            project.tags.some((tag) => tag === 'Interactive' || tag === 'Installation'),
    },
    {
        id: 'ai',
        label: '人工智慧',
        test: (project) =>
            project.tags.some((tag) =>
                ['LLM', 'RAG', 'Computer Vision', 'Emotion AI', 'Voice Synthesis'].includes(tag),
            ),
    },
    {
        id: 'immersive',
        label: 'VR / AR / MR',
        test: (project) => project.tags.some((tag) => tag === 'VR' || tag === 'AR' || tag === 'MR'),
    },
    {
        id: 'education',
        label: '教育',
        test: (project) => project.tags.includes('Education'),
    },
];

export default function ProjectsPage() {
    const [active, setActive] = useState('all');
    const current = filters.find((filter) => filter.id === active) ?? filters[0];
    const visible = projects.filter(current.test);

    return (
        <div className="catalog">
            <header className="page-intro">
                <div className="wrap">
                    <p className="kicker" lang="en">Work</p>
                    <h1>全部作品</h1>
                    <p className="deck" aria-live="polite">
                        {active === 'all'
                            ? `目前收錄的技術專案與作品，共 ${projects.length} 件。`
                            : `這個分類有 ${visible.length} 件。`}
                    </p>
                </div>
            </header>
            <div className="wrap">
                <div className="filters" role="group" aria-label="作品分類">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            type="button"
                            aria-pressed={active === filter.id}
                            onClick={() => setActive(filter.id)}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
                {visible.length === 0 ? (
                    <p className="empty">這個分類目前沒有作品。</p>
                ) : (
                    visible.map((project) => {
                        const cover = project.gallery?.[0];
                        const number = String(projects.indexOf(project) + 1).padStart(2, '0');
                        const hasVideo = project.links?.some((link) => link.type === 'youtube');
                        return (
                            <article className="entry" key={project.id}>
                                <Link to={`/projects/${project.id}`} className="entry-link">
                                    <p className="entry-meta">
                                        <span>{number}</span>
                                        <span>{displayDate(project.period)}</span>
                                        <span>{project.role}</span>
                                        {project.featured && <span>精選</span>}
                                        {hasVideo && <span>影片</span>}
                                    </p>
                                    <h2>{titleText(project.title)}</h2>
                                    <p className="subtitle" lang="en">{titleText(project.subtitle)}</p>
                                    {cover && (
                                        <figure className="media">
                                            <div className="media-frame">
                                                <img
                                                    src={publicUrl(cover.src)}
                                                    alt={cover.alt || cover.caption || project.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                />
                                            </div>
                                            {cover.caption && <figcaption>{cover.caption}</figcaption>}
                                        </figure>
                                    )}
                                    <p className="entry-summary">{project.summary}</p>
                                    <div className="tagline">
                                        <InlineList items={project.tags} />
                                    </div>
                                    <span className="link-arrow">
                                        閱讀 <span className="arrow" aria-hidden="true">→</span>
                                    </span>
                                </Link>
                            </article>
                        );
                    })
                )}
            </div>
        </div>
    );
}
