import { companyProjects, personalProjects, schoolProjects } from '../data/projects';
import CompanyList from '../components/CompanyList';
import WorkLink from '../components/WorkLink';

export default function ProjectsPage() {
    return (
        <div className="catalog">
            <header className="page-intro">
                <div className="wrap">
                    <p className="kicker" lang="en">Work</p>
                    <h1>全部作品</h1>
                    <p className="deck">
                        個人接案與在學作品可以打開閱讀。任職期間的專案只列出名稱、角色、時間與職責。
                    </p>
                </div>
            </header>

            <div className="wrap">
                <div className="group-head">
                    <p className="group-title">個人接案</p>
                </div>
                <div className="plates">
                    {personalProjects.map((project, index) => (
                        <WorkLink
                            key={project.id}
                            project={project}
                            index={index}
                            heading="h2"
                            cta="閱讀"
                            layout="plate"
                            showTags
                            showVideo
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
                            heading="h2"
                            cta="閱讀"
                            layout="row"
                            showTags
                            showVideo
                        />
                    ))}
                </div>

                <div className="group-head">
                    <p className="group-title">任職作品</p>
                </div>
                <CompanyList items={companyProjects} />
            </div>
        </div>
    );
}
