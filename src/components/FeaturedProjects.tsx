import { Link } from 'react-router-dom';
import { companyProjects, schoolProjects } from '../data/projects';
import { displayDate, titleText } from '../utils/format';
import CompanyList from './CompanyList';

export default function FeaturedProjects() {
    return (
        <section className="section" id="work">
            <div className="wrap">
                <div className="section-head">
                    <div>
                        <p className="kicker" lang="en">Work</p>
                        <h2>作品</h2>
                    </div>
                    <Link to="/projects" className="link-arrow more-link">
                        全部作品 <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                </div>

                <p className="group-title">在學與個人</p>
                <div>
                    {schoolProjects.map((project) => (
                        <article className="feature" key={project.id}>
                            <Link to={`/projects/${project.id}`} className="feature-link">
                                <p className="feature-meta">
                                    <span>{displayDate(project.period)}</span>
                                    <span>{project.role}</span>
                                </p>
                                <h3>{titleText(project.title)}</h3>
                                <p className="subtitle" lang="en">{titleText(project.subtitle)}</p>
                                <p className="feature-summary">{project.summary}</p>
                                <span className="link-arrow">
                                    閱讀這件作品 <span className="arrow" aria-hidden="true">→</span>
                                </span>
                            </Link>
                        </article>
                    ))}
                </div>

                <p className="index-title">任職作品</p>
                <CompanyList items={companyProjects} />
            </div>
        </section>
    );
}
