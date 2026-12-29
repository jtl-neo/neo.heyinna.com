import { Link } from 'react-router-dom';
import { homeProjects, type Project } from '../data/projects';
import { displayDate, publicUrl, titleText } from '../utils/format';

function Feature({ project }: { project: Project }) {
    const cover = project.cover ?? project.gallery?.[0];
    const linked = project.ownership !== 'company';
    const body = (
        <>
            {cover && (
                <img
                    className="feature-cover"
                    src={publicUrl(cover.src)}
                    alt={cover.alt || cover.caption || project.title}
                    loading="lazy"
                    decoding="async"
                />
            )}
            <div className="feature-body">
                <p className="feature-meta">
                    <span>{displayDate(project.period)}</span>
                    <span>{project.role}</span>
                </p>
                <h3>{titleText(project.title)}</h3>
                <p className="feature-summary">{project.summary}</p>
                {linked && (
                    <span className="link-arrow">
                        閱讀這件作品 <span className="arrow" aria-hidden="true">→</span>
                    </span>
                )}
            </div>
        </>
    );

    return (
        <article className="feature">
            {linked ? (
                <Link to={`/projects/${project.id}`} className="feature-link">{body}</Link>
            ) : (
                <div className="feature-link">{body}</div>
            )}
        </article>
    );
}

export default function FeaturedProjects() {
    return (
        <section className="section" id="work">
            <div className="wrap">
                <div className="section-head">
                    <div>
                        <p className="kicker" lang="en">Work</p>
                        <h2>代表作品</h2>
                    </div>
                    <Link to="/projects" className="link-arrow more-link">
                        全部作品 <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                </div>

                {homeProjects.map((project) => (
                    <Feature key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
