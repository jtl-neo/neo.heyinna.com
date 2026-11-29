import { profile } from '../data/profile';
import { timeline } from '../data/timeline';
import { displayDate } from '../utils/format';
import Prose from './Prose';
import SectionHead from './SectionHead';

export default function About() {
    const education = timeline
        .filter((item) => item.category === 'education')
        .sort((a, b) => b.sortDate - a.sortDate);
    const jobs = timeline
        .filter((item) => item.category === 'work')
        .sort((a, b) => b.sortDate - a.sortDate);

    return (
        <section className="section" id="about">
            <div className="wrap">
                <SectionHead index="02" kicker="About" title="關於" />
                <div className="about-lead reveal">
                    <Prose text={profile.goal} />
                </div>

                <div className="facts">
                    <div className="reveal">
                        <h3>教育</h3>
                        {education.map((item) => (
                            <div className="fact" key={item.title}>
                                <p className="fact-date">{displayDate(item.date)}</p>
                                <p className="fact-title">{item.title}</p>
                                {item.description && <p className="fact-desc">{item.description}</p>}
                            </div>
                        ))}
                    </div>
                    <div className="reveal">
                        <h3>工作</h3>
                        {jobs.map((item) => (
                            <div className="fact" key={item.title}>
                                <p className="fact-date">{displayDate(item.date)}</p>
                                <p className="fact-title">{item.title}</p>
                                {item.description && <p className="fact-desc">{item.description}</p>}
                            </div>
                        ))}
                    </div>
                    <div className="reveal">
                        <h3>專長</h3>
                        <ul className="stack-list">
                            {profile.expertise.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="reveal">
                        <h3>在校成就</h3>
                        <ul className="stack-list">
                            {profile.achievements.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="span-row reveal">
                        <h3>服務</h3>
                        <ul className="stack-list">
                            {profile.services.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
