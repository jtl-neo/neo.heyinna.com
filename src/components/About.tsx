import { profile } from '../data/profile';
import Prose from './Prose';

export default function About() {
    return (
        <section className="section" id="about">
            <div className="wrap">
                <p className="kicker" lang="en">About</p>
                <h2>關於</h2>
                <div className="about-lead">
                    <Prose text={profile.goal} />
                </div>

                <div className="facts">
                    <div>
                        <h3>專長</h3>
                        <ul className="stack-list">
                            {profile.expertise.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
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
