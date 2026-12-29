import { timeline, type TimelineEntry } from '../data/timeline';
import { displayDate, titleText } from '../utils/format';

const labels: Record<TimelineEntry['category'], string> = {
    work: '工作',
    education: '教育',
    talk: '演講',
    paper: '投稿',
};

export default function Timeline() {
    const items = [...timeline].sort((a, b) => b.sortDate - a.sortDate);

    return (
        <section className="section" id="experience">
            <div className="wrap">
                <p className="kicker" lang="en">Experience</p>
                <h2>經歷</h2>
                <ol className="tl">
                    {items.map((item) => (
                        <li className="tl-item" key={`${item.sortDate}-${item.title}`}>
                            <p className="tl-date">{displayDate(item.date)}</p>
                            <p className="tl-cat">{labels[item.category]}</p>
                            <h3 className="tl-title">{titleText(item.title)}</h3>
                            {item.description && <p className="tl-desc">{item.description}</p>}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
