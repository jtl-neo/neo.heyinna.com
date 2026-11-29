import { profile } from '../data/profile';
import SectionHead from './SectionHead';

export default function Contact() {
    return (
        <section className="section contact-section" id="contact">
            <div className="wrap">
                <SectionHead index="06" kicker="Contact" title="聯絡" />
                <p className="lede">歡迎聯繫我討論合作機會、技術交流或任何想法</p>
                <p>
                    <a className="contact-mail" href={`mailto:${profile.email}`}>
                        {profile.email}
                    </a>
                </p>
                <p>
                    <a className="contact-site" href={profile.website} target="_blank" rel="noopener noreferrer">
                        neo.heyinna.com
                        <span className="sr-only">（另開新視窗）</span>
                    </a>
                </p>
            </div>
        </section>
    );
}
