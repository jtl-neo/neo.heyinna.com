import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { displayDate, publicUrl, titleText } from '../utils/format';

export default function FeaturedProjects() {
    const featured = projects.filter((project) => project.featured);
    const others = projects.filter((project) => !project.featured);

    return (
        <section className="section" id="work">
            <div className="wrap">
                <div className="section-head">
                    <div>
                        <p className="kicker" lang="en">Selected work</p>
                        <h2>精選作品</h2>
                    </div>
                    <Link to="/projects" className="link-arrow more-link">
                        全部作品 <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                </div>

                <div>
                    {featured.map((project) => {
                        const cover = project.gallery?.[0];
                        const number = String(projects.indexOf(project) + 1).padStart(2, '0');
                        return (
                            <article className="feature" key={project.id}>
                                <Link to={`/projects/${project.id}`} className="feature-link">
                                    <p className="feature-meta">
                                        <span>{number}</span>
                                        <span>{displayDate(project.period)}</span>
                                        <span>{project.role}</span>
                                    </p>
                                    <h3>{titleText(project.title)}</h3>
                                    <p className="subtitle" lang="en">{titleText(project.subtitle)}</p>
                                    {cover && (
                                        <figure className="media">
                                            <div className="media-frame">
                                                <img
                                                    src={publicUrl(cover.src)}
                                                    alt={cover.alt || cover.caption || project.title}
                                                    loading={number === '01' ? 'eager' : 'lazy'}
                                                    fetchPriority={number === '01' ? 'high' : 'auto'}
                                                    decoding="async"
                                                />
                                            </div>
                                            {cover.caption && <figcaption>{cover.caption}</figcaption>}
                                        </figure>
                                    )}
                                    <p className="feature-summary">{project.summary}</p>
                                    <span className="link-arrow">
                                        閱讀這件作品 <span className="arrow" aria-hidden="true">→</span>
                                    </span>
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <h3 className="index-title">其他作品</h3>
                <ul className="index">
                    {others.map((project) => (
                        <li key={project.id}>
                            <Link to={`/projects/${project.id}`}>
                                <p className="index-date">
                                    {displayDate(project.period)}
                                    <br />
                                    {project.role}
                                </p>
                                <h4 className="index-name">{titleText(project.title)}</h4>
                                <p className="index-summary">{project.summary}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
