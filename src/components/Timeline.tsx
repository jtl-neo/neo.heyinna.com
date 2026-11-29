import { useState } from 'react';
import { Link } from 'react-router-dom';
import { timeline } from '../data/timeline';
import { detailProjects } from '../data/projects';
import { displayDate, titleText } from '../utils/format';
import SectionHead from './SectionHead';

const categories = [
    { key: 'all', label: '全部' },
    { key: 'work', label: '工作' },
    { key: 'education', label: '教育' },
    { key: 'project', label: '專案' },
    { key: 'award', label: '獲獎' },
    { key: 'talk', label: '演講' },
    { key: 'freelance', label: '接案' },
];

export default function Timeline() {
    const [active, setActive] = useState('all');
    const sorted = [...timeline].sort((a, b) => b.sortDate - a.sortDate);
    const items = active === 'all' ? sorted : sorted.filter((item) => item.category === active);

    return (
        <section className="section" id="experience">
            <div className="wrap">
                <SectionHead index="03" kicker="Experience" title="經歷" />
                <div className="filters" role="group" aria-label="經歷分類">
                    {categories.map((category) => (
                        <button
                            key={category.key}
                            type="button"
                            aria-pressed={active === category.key}
                            onClick={() => setActive(category.key)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {items.length === 0 ? (
                    <p className="empty">這個分類目前沒有紀錄。</p>
                ) : (
                    <ol className="tl">
                        {items.map((item, index) => {
                            const label = categories.find((category) => category.key === item.category)?.label;
                            const detailLink = detailProjects.some((project) => project.id === item.link);
                            return (
                                <li className="tl-item reveal" key={`${item.sortDate}-${item.title}-${index}`}>
                                    <p className="tl-date">{displayDate(item.date)}</p>
                                    <p className="tl-cat">{label}</p>
                                    <h3 className="tl-title">
                                        {item.link && detailLink ? (
                                            <Link to={`/projects/${item.link}`}>{titleText(item.title)}</Link>
                                        ) : (
                                            titleText(item.title)
                                        )}
                                    </h3>
                                    {item.description && <p className="tl-desc">{item.description}</p>}
                                </li>
                            );
                        })}
                    </ol>
                )}
            </div>
        </section>
    );
}
