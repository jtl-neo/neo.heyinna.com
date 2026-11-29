import { profile } from '../data/profile';
import InlineList from './InlineList';
import SectionHead from './SectionHead';

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="wrap">
                <SectionHead index="05" kicker="Skills" title="技術能力" />
                <div className="skill-table">
                    {profile.skills.map((group) => (
                        <div className="skill-row reveal" key={group.category}>
                            <h3>{group.category}</h3>
                            <InlineList items={group.items} />
                        </div>
                    ))}
                    <div className="skill-row reveal">
                        <h3>證照與學程</h3>
                        <InlineList items={profile.certifications} />
                    </div>
                    <div className="skill-row reveal">
                        <h3>語言</h3>
                        <InlineList items={[...profile.languages, '中文（母語）']} />
                    </div>
                </div>
            </div>
        </section>
    );
}
