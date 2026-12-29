export interface TimelineEntry {
    date: string;
    sortDate: number; // YYYYMM for sorting
    title: string;
    category: 'work' | 'education' | 'talk' | 'paper';
    description?: string;
}

const rawTimeline: TimelineEntry[] = [
    {
        date: '在學',
        sortDate: 202612,
        title: '逢甲大學 — 資訊工程學系碩士班',
        category: 'education',
        description: 'SAIL 實驗室。',
    },
    {
        date: '2020.09 - 2024.06',
        sortDate: 202009,
        title: '台中教育大學 — 數位內容科技學系 學士',
        category: 'education',
        description: '以全系排名第一的優異成績畢業。',
    },
    {
        date: '2020.11 - 2024.06',
        sortDate: 202011,
        title: '台中教育大學 — 計畫工讀',
        category: 'work',
        description: '參與多項產學合作計畫開發。',
    },
    {
        date: '2024.05 - 2024.06',
        sortDate: 202405,
        title: '投稿第五屆台灣商業教育與管理研討會',
        category: 'paper',
    },
    {
        date: '2024.09 - 2026.09',
        sortDate: 202409,
        title: '文創技研有限公司 — 互動工程師',
        category: 'work',
        description: '主導燈會互動裝置、IoT 系統與智慧營運平台之開發。',
    },
    {
        date: '2025.12',
        sortDate: 202512,
        title: '受邀擔任台中教育大學企業講師',
        category: 'talk',
        description: '講題：N8N 與 MCP 實務應用（教育測驗統計研究所）',
    },
];

export const timeline: TimelineEntry[] = rawTimeline.map(entry => {
    if (entry.date.includes('now') || entry.date.includes('至今')) {
        const d = new Date();
        const yyyy_mm = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
        return { ...entry, date: entry.date.replace(/now|至今/g, yyyy_mm) };
    }
    return entry;
});
