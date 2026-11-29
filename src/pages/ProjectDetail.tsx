import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { detailProjects, type ProjectLink } from '../data/projects';
import InlineList from '../components/InlineList';
import Prose from '../components/Prose';
import { displayDate, publicUrl, tidyCopy, titleText, youtubeId } from '../utils/format';

const linkLabels: Record<ProjectLink['type'], string> = {
    github: 'GitHub',
    youtube: 'YouTube',
    website: 'Website',
    demo: 'Live Demo',
    paper: 'Paper',
    other: 'Link',
};

export default function ProjectDetail() {
    const { id } = useParams<{ id: string }>();
    const project = detailProjects.find((item) => item.id === id);
    const [lightbox, setLightbox] = useState<number | null>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!project) return;
        document.title = `${project.title} — 林敬棠 Neo Lin`;
        const description = document.querySelector('meta[name="description"]');
        const previous = description?.getAttribute('content');
        description?.setAttribute('content', project.summary);
        return () => {
            document.title = '林敬棠 Neo Lin — 互動工程師';
            if (previous) description?.setAttribute('content', previous);
        };
    }, [project]);

    const images = project?.gallery ?? [];
    const open = lightbox !== null && images[lightbox] !== undefined;

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
            openerRef.current?.focus();
        };
    }, [open]);

    useEffect(() => {
        if (lightbox === null) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setLightbox(null);
            if (event.key === 'ArrowRight') {
                setLightbox((current) =>
                    current === null ? current : Math.min(current + 1, images.length - 1),
                );
            }
            if (event.key === 'ArrowLeft') {
                setLightbox((current) => (current === null ? current : Math.max(current - 1, 0)));
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightbox, images.length]);

    if (!project) return <Navigate to="/projects" replace />;

    const index = detailProjects.findIndex((item) => item.id === project.id);
    const previous = index > 0 ? detailProjects[index - 1] : undefined;
    const next = index < detailProjects.length - 1 ? detailProjects[index + 1] : undefined;
    const videos = (project.links ?? []).filter((link) => link.type === 'youtube' && youtubeId(link.url));
    const currentImage = lightbox !== null ? images[lightbox] : undefined;

    return (
        <article className="detail">
            <div className="wrap">
                <Link to="/projects" className="back">
                    ← 全部作品
                </Link>
                <header className="detail-hero">
                    <h1 className="detail-title">{titleText(project.title)}</h1>
                    {project.subtitle && (
                        <p className="subtitle" lang="en">{titleText(project.subtitle)}</p>
                    )}
                    <p className="detail-meta">
                        <span>
                            角色
                            <strong>{project.role}</strong>
                        </span>
                        <span>
                            時間
                            <strong>{displayDate(project.period)}</strong>
                        </span>
                    </p>
                    {project.tags.length > 0 && (
                        <div className="detail-tags">
                            <InlineList items={project.tags} />
                        </div>
                    )}
                </header>

                {(images.length > 0 || videos.length > 0) && (
                    <div className="detail-media">
                        {images.map((image, imageIndex) => (
                            <figure className="media" key={image.src}>
                                <button
                                    type="button"
                                    className="media-zoom"
                                    aria-label={`放大檢視${image.caption ? `：${image.caption}` : ''}`}
                                    onClick={(event) => {
                                        openerRef.current = event.currentTarget;
                                        setLightbox(imageIndex);
                                    }}
                                >
                                    <img
                                        src={publicUrl(image.src)}
                                        alt={image.alt || image.caption || project.title}
                                        loading={imageIndex === 0 ? 'eager' : 'lazy'}
                                        decoding="async"
                                    />
                                </button>
                                <figcaption>
                                    <span>{image.caption || image.alt || project.title}</span>
                                    <span className="zoom-hint">點擊放大</span>
                                </figcaption>
                            </figure>
                        ))}
                        {videos.map((video) => {
                            const videoId = youtubeId(video.url);
                            if (!videoId) return null;
                            const label = video.label || project.title;
                            return (
                                <figure className="media video-shot" key={video.url}>
                                    <div className="video-frame">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${videoId}`}
                                            title={label}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                            loading="lazy"
                                        />
                                    </div>
                                    <figcaption>{label}</figcaption>
                                </figure>
                            );
                        })}
                    </div>
                )}

                <div className="detail-copy">
                    <section className="reveal">
                        <h2>專案概述</h2>
                        <Prose text={project.description || project.summary} />
                    </section>

                    {project.architecture && project.architecture.length > 0 && (
                        <section className="reveal">
                            <h2>系統架構與實現</h2>
                            <ol className="blocks">
                                {project.architecture.map((block) => (
                                    <li key={block.title}>
                                        <h3>{block.title}</h3>
                                        <p>{tidyCopy(block.content)}</p>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {project.challenges && project.challenges.length > 0 && (
                        <section className="reveal">
                            <h2>核心挑戰與洞察</h2>
                            <ol className="blocks">
                                {project.challenges.map((block) => (
                                    <li key={block.title}>
                                        <h3>{block.title}</h3>
                                        <p>{tidyCopy(block.content)}</p>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {project.highlights && project.highlights.length > 0 && (
                        <section className="reveal">
                            <h2>重點</h2>
                            <ul className="result-list">
                                {project.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {project.results && project.results.length > 0 && (
                        <section className="reveal">
                            <h2>主要成果</h2>
                            <ul className="result-list">
                                {project.results.map((result) => (
                                    <li key={result}>{tidyCopy(result)}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {project.links && project.links.length > 0 && (
                        <section className="reveal">
                            <h2>相關連結</h2>
                            <ul className="link-list">
                                {project.links.map((link) => (
                                    <li key={link.url}>
                                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                                            {link.label || linkLabels[link.type]}
                                            <span className="sr-only">（另開新視窗）</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                {(previous || next) && (
                    <nav className="pager reveal" aria-label="其他作品">
                        {previous && (
                            <Link to={`/projects/${previous.id}`}>
                                <span className="pager-kicker">上一件</span>
                                <strong>{titleText(previous.title)}</strong>
                            </Link>
                        )}
                        {next && (
                            <Link to={`/projects/${next.id}`} className="next">
                                <span className="pager-kicker">下一件</span>
                                <strong>{titleText(next.title)}</strong>
                            </Link>
                        )}
                    </nav>
                )}
            </div>

            {open && currentImage && (
                <div
                    className="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={currentImage.caption || '圖片預覽'}
                    onClick={() => setLightbox(null)}
                >
                    <div className="lightbox-bar" onClick={(event) => event.stopPropagation()}>
                        <span>
                            {(lightbox ?? 0) + 1} / {images.length}
                        </span>
                        <button ref={closeRef} type="button" onClick={() => setLightbox(null)}>
                            關閉
                        </button>
                    </div>
                    <div className="lightbox-stage">
                        <img
                            src={publicUrl(currentImage.src)}
                            alt={currentImage.alt || currentImage.caption || project.title}
                            onClick={(event) => event.stopPropagation()}
                        />
                    </div>
                    <div className="lightbox-foot" onClick={(event) => event.stopPropagation()}>
                        <button
                            type="button"
                            onClick={() => setLightbox((current) => (current === null ? current : current - 1))}
                            disabled={lightbox === 0}
                        >
                            上一張
                        </button>
                        <p className="lightbox-caption">{currentImage.caption}</p>
                        <button
                            type="button"
                            onClick={() => setLightbox((current) => (current === null ? current : current + 1))}
                            disabled={lightbox === images.length - 1}
                        >
                            下一張
                        </button>
                    </div>
                </div>
            )}
        </article>
    );
}
