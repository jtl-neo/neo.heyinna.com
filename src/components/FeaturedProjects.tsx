import { Link } from 'react-router-dom';
import { companyProjects, personalProjects, schoolProjects } from '../data/projects';
import CompanyList from './CompanyList';
import SectionHead from './SectionHead';
import WorkLink from './WorkLink';

export default function FeaturedProjects() {
    return (
        <section className="section" id="work">
            <div className="wrap">
                <SectionHead
                    index="01"
                    kicker="Work"
                    title="作品"
                    action={(
                        <Link to="/projects" className="link-arrow more-link">
                            全部作品 <span className="arrow" aria-hidden="true">→</span>
                        </Link>
                    )}
                />

                <div className="group-head">
                    <p className="group-title">個人接案</p>
                </div>
                <div className="plates">
                    {personalProjects.map((project, index) => (
                        <WorkLink
                            key={project.id}
                            project={project}
                            index={index}
                            heading="h3"
                            cta="閱讀這件作品"
                            layout="plate"
                        />
                    ))}
                </div>

                <div className="group-head">
                    <p className="group-title">在學作品</p>
                </div>
                <div className="rows">
                    {schoolProjects.map((project, index) => (
                        <WorkLink
                            key={project.id}
                            project={project}
                            index={index}
                            heading="h3"
                            cta="閱讀這件作品"
                            layout="row"
                        />
                    ))}
                </div>

                <div className="group-head">
                    <p className="group-title">任職作品</p>
                </div>
                <CompanyList items={companyProjects} />
            </div>
        </section>
    );
}
