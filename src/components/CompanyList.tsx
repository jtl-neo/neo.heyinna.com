import type { Project } from '../data/projects';
import InlineList from './InlineList';
import { displayDate, titleText } from '../utils/format';

function startKey(period: string): number {
    const match = period.match(/(\d{4})\.(\d{2})/);
    return match ? Number(match[1]) * 100 + Number(match[2]) : 0;
}

export default function CompanyList({ items }: { items: Project[] }) {
    const sorted = [...items].sort((a, b) => startKey(b.period) - startKey(a.period));

    return (
        <ul className="index">
            {sorted.map((project) => (
                <li key={project.id}>
                    <div className="row">
                        <p className="index-date">
                            {displayDate(project.period)}
                            <br />
                            {project.role}
                        </p>
                        <div>
                            <h3 className="index-name">{titleText(project.title)}</h3>
                            <p className="index-summary">{project.summary}</p>
                            {project.tags.length > 0 && (
                                <div className="tagline">
                                    <InlineList items={project.tags} />
                                </div>
                            )}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}
