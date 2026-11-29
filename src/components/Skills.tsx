import { profile } from '../data/profile';
import InlineList from './InlineList';

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="wrap">
                <p className="kicker" lang="en">Skills</p>
                <h2>技術能力</h2>
                <div className="skill-table">
                    {profile.skills.map((group) => (
                        <div className="skill-row" key={group.category}>
                            <h3>{group.category}</h3>
                            <InlineList items={group.items} />
                        </div>
                    ))}
                    <div className="skill-row">
                        <h3>證照與學程</h3>
                        <InlineList items={profile.certifications} />
                    </div>
                    <div className="skill-row">
                        <h3>語言</h3>
                        <InlineList items={[...profile.languages, '中文（母語）']} />
                    </div>
                </div>
            </div>
        </section>
    );
}
