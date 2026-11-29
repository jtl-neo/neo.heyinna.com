import { profile } from '../data/profile';

export default function Hero() {
    return (
        <section className="intro">
            <div className="wrap intro-grid">
                <div>
                    <p className="kicker" lang="en">Creative Technologist</p>
                    <h1>
                        <span className="intro-zh">{profile.name.zh}</span>
                        <span className="intro-en" lang="en">{profile.name.en}</span>
                    </h1>
                    <p className="intro-role">
                        互動工程師 · 文創技研有限公司
                        <br />
                        逢甲大學資訊工程學系碩士班 · SAIL 實驗室
                    </p>
                </div>
                <p className="lede">{profile.summary}</p>
            </div>
        </section>
    );
}
