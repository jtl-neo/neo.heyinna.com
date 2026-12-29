import { profile } from '../data/profile';

const awards = [
    {
        date: '2026.12',
        title: '資策會 AI 創新實戰大賽 AI 創新精銳獎（佳作）',
        desc: '「智策 AI：2026 資策會 AI 創新實戰大賽」。隊伍「資安101」，與隊友陳柏諭共同完成具自癒能力的 RAG 知識庫污染防禦 Agent 系統。',
    },
    {
        date: '2024.11',
        title: '東海大數據競賽入圍決賽',
        desc: '晶圓劃痕的影像辨識分類 — 準確率達 99%',
    },
    {
        date: '2024.06',
        title: '學生聯合展覽競賽第三名',
        desc: '整合 Gemini 1.5、RAG、BERT 情緒分類及 Bert-VITS 2 語音合成，開發 AI 導覽員。',
    },
    {
        date: '2024.01',
        title: '教育大數據微學分成果展優等',
        desc: '「生生有學伴」— 結合語音辨識與 Gemini 的 iOS 智慧捷徑，驗證對話式 AI 學習體驗。',
    },
    {
        date: '2023.11',
        title: '東海大數據競賽入圍決賽',
        desc: '晶圓重工的影像辨識分類 — 準確率達 98%',
    },
];

export default function Awards() {
    return (
        <section className="section" id="awards">
            <div className="wrap">
                <p className="kicker" lang="en">Recognition</p>
                <h2>競賽與榮譽</h2>
                <ol className="award-list">
                    {awards.map((award) => (
                        <li key={award.date + award.title}>
                            <p className="fact-date">{award.date}</p>
                            <h3>{award.title}</h3>
                            <p>{award.desc}</p>
                        </li>
                    ))}
                </ol>
                <div className="honors">
                    <p className="fact-date">{profile.honors.school}</p>
                    <p>{profile.honors.items.join('、')}</p>
                </div>
            </div>
        </section>
    );
}
