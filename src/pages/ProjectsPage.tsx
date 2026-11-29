import { Link } from 'react-router-dom';
import { companyProjects, schoolProjects } from '../data/projects';
import InlineList from '../components/InlineList';
import CompanyList from '../components/CompanyList';
import { displayDate, publicUrl, titleText } from '../utils/format';

export default function ProjectsPage() {
    return (
        <div className="catalog">
            <header className="page-intro">
                <div className="wrap">
                    <p className="kicker" lang="en">Work</p>
                    <h1>全部作品</h1>
                    <p className="deck">
                        在學與個人作品可以打開閱讀。任職期間的專案只列出名稱、角色、時間與職責。
                    </p>
                </div>
            </header>

            <div className="wrap">
                <p className="group-title">在學與個人</p>
                {schoolProjects.map((project) => {
                    const cover = project.gallery?.[0];
                    const hasVideo = project.links?.some((link) => link.type === 'youtube');
                    return (
                        <article className="entry" key={project.id}>
                            <Link to={`/projects/${project.id}`} className="entry-link">
                                <p className="entry-meta">
                                    <span>{displayDate(project.period)}</span>
                                    <span>{project.role}</span>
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
                                {project.tags.length > 0 && (
                                    <div className="tagline">
                                        <InlineList items={project.tags} />
                                    </div>
                                )}
                                <span className="link-arrow">
                                    閱讀 <span className="arrow" aria-hidden="true">→</span>
                                </span>
                            </Link>
                        </article>
                    );
                })}

                <p className="index-title">任職作品</p>
                <CompanyList items={companyProjects} />
            </div>
        </div>
    );
}
