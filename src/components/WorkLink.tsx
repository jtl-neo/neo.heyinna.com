import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { displayDate, publicUrl, titleText } from '../utils/format';
import InlineList from './InlineList';

export default function WorkLink({
    project,
    index,
    heading,
    cta,
    layout,
    showTags = false,
    showVideo = false,
}: {
    project: Project;
    index: number;
    heading: 'h2' | 'h3';
    cta: string;
    layout: 'plate' | 'row';
    showTags?: boolean;
    showVideo?: boolean;
}) {
    const Title = heading;
    const number = String(index + 1).padStart(2, '0');
    const cover = project.gallery?.[0];
    const hasVideo = showVideo && project.links?.some((link) => link.type === 'youtube');

    const title = <Title className="work-title">{titleText(project.title)}</Title>;
    const subtitle = project.subtitle ? (
        <p className="subtitle" lang="en">{titleText(project.subtitle)}</p>
    ) : null;
    const summary = layout === 'plate'
        ? <p className="feature-summary">{project.summary}</p>
        : <p className="entry-summary">{project.summary}</p>;
    const tags = showTags && project.tags.length > 0 ? (
        <div className="tagline">
            <InlineList items={project.tags} />
        </div>
    ) : null;
    const ctaNode = (
        <span className="link-arrow">
            {cta} <span className="arrow" aria-hidden="true">→</span>
        </span>
    );

    if (layout === 'plate') {
        return (
            <article className={`plate reveal${cover ? ' has-cover' : ''}`}>
                <Link to={`/projects/${project.id}`} className="plate-link">
                    {cover && (
                        <img
                            className="plate-cover"
                            src={publicUrl(cover.src)}
                            alt={cover.alt || cover.caption || project.title}
                            loading="lazy"
                            decoding="async"
                        />
                    )}
                    <div className="plate-top">
                        <span className="plate-index" aria-hidden="true">{number}</span>
                        <span className="plate-date">{displayDate(project.period)}</span>
                    </div>
                    <div className="plate-body">
                        {title}
                        {subtitle}
                        {summary}
                        {tags}
                        <div className="plate-end">
                            <p className="entry-meta">
                                <span>{project.role}</span>
                                {hasVideo && <span>影片</span>}
                            </p>
                            {ctaNode}
                        </div>
                    </div>
                </Link>
            </article>
        );
    }

    return (
        <article className={`entry reveal${cover ? ' has-cover' : ''}`}>
            <Link to={`/projects/${project.id}`} className="entry-link">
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
                <span className="entry-index" aria-hidden="true">{number}</span>
                <div className="entry-main">
                    {title}
                    {subtitle}
                    <p className="entry-meta">
                        <span>{displayDate(project.period)}</span>
                        <span>{project.role}</span>
                        {hasVideo && <span>影片</span>}
                    </p>
                    {summary}
                    {tags}
                </div>
                {ctaNode}
            </Link>
        </article>
    );
}
