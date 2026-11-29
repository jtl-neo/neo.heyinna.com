import { profile } from '../data/profile';
import { scrollToId } from '../utils/format';

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-name">
            <p className="kicker hero-kicker" lang="en">Creative Technologist</p>
            <div className="wrap hero-stage">
                <div className="hero-shift">
                    <h1 id="hero-name">
                        <span className="intro-zh">{profile.name.zh}</span>
                        <span className="intro-en" lang="en">{profile.name.en}</span>
                    </h1>
                    <p className="intro-role">
                        互動工程師 · 文創技研有限公司
                        <br />
                        逢甲大學資訊工程學系碩士班 · SAIL 實驗室
                    </p>
                </div>
                <div className="hero-foot">
                    <p className="lede">{profile.summary}</p>
                    <a
                        className="hero-scroll"
                        href="#work"
                        onClick={(event) => {
                            event.preventDefault();
                            scrollToId('work');
                        }}
                    >
                        作品
                        <span className="hero-scroll-line" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
