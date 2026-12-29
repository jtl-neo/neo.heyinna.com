export interface ProjectLink {
    type: 'github' | 'youtube' | 'website' | 'demo' | 'paper' | 'other';
    url: string;
    label?: string;
}

export interface GalleryImage {
    src: string;
    caption?: string;
    alt?: string;
}

export interface Project {
    id: string;
    title: string;
    subtitle?: string;
    role: string;
    period: string;
    tags: string[];
    summary: string;
    /** Company work stays summary-only. School and personal work can be detailed. */
    ownership: 'company' | 'school' | 'personal';
    /** Home page thumbnail; falls back to the first gallery image. */
    cover?: GalleryImage;
    description?: string;
    architecture?: { title: string; content: string }[];
    challenges?: { title: string; content: string }[];
    results?: string[];
    highlights?: string[];
    images?: string[];
    links?: ProjectLink[];
    gallery?: GalleryImage[];
}

const rawProjects: Project[] = [
    {
        id: 'taipei-digital-art-2026',
        title: '2026 台北數位藝術節 人流監控裝置',
        role: '個人接案（安裝與部署）',
        period: '2026.10.31',
        tags: [],
        summary: '於台北數位藝術節安裝人流監控裝置，協助活動廠商掌握出入口人流。',
        ownership: 'personal',
        description:
            '活動廠商需要掌握會場出入口的人流。這件個人接案負責安裝與部署，於 2026 台北數位藝術節現場計數進出人數，並把結果交到授權人員可登入的雲端儀表板。',
        highlights: [
            '邊緣 AI 人流計數',
            '雲端儀表板：授權登入，離線後再同步',
            '自製電源管理',
        ],
    },
    {
        id: 'wedding-photo-booth',
        title: '婚禮會場拍照互動裝置',
        role: '個人專案',
        period: '2026.11.22',
        tags: [],
        summary: '為婚禮會場開發拍照互動裝置，拍完可當場列印帶走。',
        ownership: 'personal',
        description:
            '賓客希望留下一張可以帶走的合照。這件個人專案為婚禮會場做了一套拍照裝置：攝影機拍攝來賓，電視同時顯示即時畫面與參考姿勢，來賓用平板操作並按下快門。拍完後立刻在現場列印，照片附有 QR code，掃描即可儲存數位檔。',
        highlights: [
            '電視顯示即時畫面與參考姿勢',
            '平板操作拍攝',
            '現場立即列印，附 QR code 儲存數位照片',
        ],
        gallery: [
            {
                src: 'projects/wedding-photo-booth/setup.webp',
                caption: '現場配置',
                alt: '插畫：婚禮拍照裝置的現場配置，電視、攝影機、平板與印表機',
            },
            {
                src: 'projects/wedding-photo-booth/guests.webp',
                caption: '賓客拍照',
                alt: '插畫：賓客在電視前擺姿勢，螢幕顯示即時畫面',
            },
            {
                src: 'projects/wedding-photo-booth/confirm.webp',
                caption: '平板確認',
                alt: '插畫：平板上的重拍與確認',
            },
            {
                src: 'projects/wedding-photo-booth/frame-diamond.webp',
                caption: '相框樣式：藍色菱格',
                alt: '插畫：藍色菱格邊框的列印照片',
            },
            {
                src: 'projects/wedding-photo-booth/frame-heart.webp',
                caption: '相框樣式：粉色愛心',
                alt: '插畫：粉色愛心邊框的列印照片',
            },
        ],
    },
    {
        id: 'ziyunyan-candy-rain',
        title: '紫雲巖糖果雨',
        subtitle: '童子葫蘆花燈的內藏投糖機構',
        role: '個人專案',
        period: '2026.12',
        tags: [],
        summary: '為紫雲巖的童子葫蘆花燈設計內藏投糖機構。停在 CAD 與採購規劃，實物尚未驗證。',
        ownership: 'personal',
        description:
            '紫雲巖的童子葫蘆花燈希望能落下糖果。這件個人專案把投糖機構從山體裡的獨立分料機，改做到葫蘆本身：水平六格轉盤承接散裝糖包，固定遮罩隔開出口，整組從底部抽出補料。雙槽預裝也改成一次倒入的散裝料倉。瀏覽器裡的機構模擬用來觀察時序，CAD 用來檢查干涉。案子停在 CAD 與採購規劃，實物原型仍待驗證。',
        highlights: [
            '網頁機構模擬（Canvas）',
            'CAD／FreeCAD 檢查干涉',
            '有線遙控與本地 Wi-Fi，安全互鎖納入規劃',
        ],
        links: [
            {
                type: 'demo',
                url: 'https://jtl-neo.github.io/ziyunyan-candy-rain/',
                label: '互動模擬',
            },
            {
                type: 'github',
                url: 'https://github.com/jtl-neo/ziyunyan-candy-rain',
                label: '原始碼',
            },
        ],
        gallery: [
            {
                src: 'projects/ziyunyan-candy-rain/mechanism.webp',
                caption: '底抽料倉與六格轉盤',
                alt: '示意圖：底抽式料倉與水平六格轉盤',
            },
            {
                src: 'projects/ziyunyan-candy-rain/extraction.webp',
                caption: '底抽與旋轉鎖定',
                alt: '檢查圖：整匣下抽與外圈鎖定',
            },
            {
                src: 'projects/ziyunyan-candy-rain/control.webp',
                caption: '有線與 Wi-Fi 控制規劃',
                alt: '規劃圖：有線操作與本地 Wi-Fi',
            },
        ],
    },
    {
        id: 'crowd-density',
        title: '智慧風速監控與人群密度感測系統',
        subtitle: 'Wind Speed and Crowd Density Monitoring',
        role: '主導開發工程師',
        period: '2025.11 - 2026.02',
        tags: ['IoT'],
        summary: '2026 中臺灣燈會。負責風速監控與人群密度感測，供現場管理使用。',
        ownership: 'company',
    },
    {
        id: 'central-control-system',
        title: '展演自動化中央控制系統 "autoControl"',
        subtitle: 'Event Automation & Central Control System',
        role: '主導開發工程師',
        period: '2025.12 - 2026.02',
        tags: [],
        summary: '2026 中臺灣燈會主燈秀。負責統整燈光、機械、音效與多媒體播放。',
        ownership: 'company',
    },
    {
        id: 'rag-defense-agent',
        title: '具自癒能力的 RAG 知識庫污染防禦 Agent 系統',
        subtitle: 'A Self-Healing Defense Agent against Knowledge Base Poisoning in RAG Systems',
        role: '與隊友陳柏諭共同完成',
        period: '2026.12',
        tags: ['RAG Security', 'AI Agent', 'LLM Security'],
        summary:
            '「智策 AI：2026 資策會 AI 創新實戰大賽」作品。目標是讓有問題的文件版本停得下、查得到、救得回。',
        ownership: 'school',
        description:
            '隨著 RAG（Retrieval-Augmented Generation）應用於產業，例如醫療知識查詢與輔助問診等高敏感場景，知識庫的安全性與可信度成為關鍵挑戰。本專案的目標是「讓有問題的文件版本停得下、查得到、救得回」。\n\n方法上突破傳統單次查詢防禦的限制，透過持續偵測、風險證據累積、主動隔離與復原機制，讓 RAG 系統從被動防禦走向具備自癒能力的主動安全治理。工作涵蓋文獻研究、方法設計、系統開發到實驗驗證，將研究構想轉化為實際運作的系統。\n\n本作為逢甲大學隊伍「資安101」的參賽作品，與隊友陳柏諭共同完成。歷經一個半月 Mentor 實戰輔導後，於 2026 年 12 月 17 日在民生科服大樓進行決賽成果發表，並獲「智策 AI：2026 資策會 AI 創新實戰大賽」AI 創新精銳獎（佳作）。',
        highlights: [
            '持續偵測、風險證據累積、主動隔離與復原',
            '文獻研究、方法設計、系統開發與實驗驗證',
        ],
        results: [
            '「智策 AI：2026 資策會 AI 創新實戰大賽」AI 創新精銳獎（佳作）',
        ],
        links: [
            {
                type: 'website',
                url: 'https://www.iii.org.tw/zh-TW/join-us/careers-news/4c945985-0fca-4108-9b7c-800b7babae20',
                label: '資策會得獎公告',
            },
            {
                type: 'other',
                url: 'https://www.linkedin.com/feed/update/urn:li:activity:7539288820735705089/',
                label: 'LinkedIn 貼文',
            },
        ],
        gallery: [
            {
                src: 'projects/rag-defense-agent/presentation.webp',
                caption: '決賽成果發表',
                alt: '林敬棠在決賽現場，於「具自癒能力的 RAG 知識庫污染防禦 Agent 系統」投影片前發表成果',
            },
            {
                src: 'projects/rag-defense-agent/award.webp',
                caption: 'AI 創新精銳獎頒獎',
                alt: '頒獎現場，隊伍手持「2026 資策會 AI 創新實戰大賽 AI 創新精銳獎」獎板',
            },
        ],
    },
    {
        id: 'ai-guide-liv3r',
        title: 'AI 多模態導覽員「璃兒」',
        subtitle: 'Multi-modal AI Tour Guide "Lier"',
        role: '互動開發、情緒AI訓練、系統部屬',
        period: '2023.09 - 2024.05',
        tags: ['LLM', 'RAG', 'Emotion AI', 'Voice Synthesis', 'Gemini 1.5', 'BERT', 'Bert-VITS 2'],
        summary: '整合語意理解、情感解析與語音合成，開發具備情感表達的 AI 導覽代理人。',
        cover: {
            src: 'https://i.ytimg.com/vi/4WYohvtWscY/hqdefault.jpg',
            alt: 'AI 多模態導覽員「璃兒」示範影片畫面',
        },
        ownership: 'school',
        description:
            '探索 AI 在導覽服務中的應用潛力，開發具備情感理解與語意邏輯的數位導覽代理人。',
        architecture: [
            {
                title: '知識增強 (RAG)',
                content:
                    '實作 RAG 技術，確保 AI 回答內容基於特定的場域知識庫，減少幻覺現象。',
            },
            {
                title: '情感解析',
                content:
                    '整合 BERT 模型進行情緒分析，使系統能根據使用者的語氣調整回應策略。',
            },
            {
                title: '多模態輸出',
                content:
                    '結合 Bert-VITS 2 進行語音合成，提供具備語調起伏的自然人聲交互。',
            },
        ],
        results: [
            '學生聯合展覽競賽第三名',
            '成功驗證 AI 導覽服務的可行性',
        ],
        links: [
            {
                type: 'youtube',
                url: 'https://youtu.be/4WYohvtWscY?si=vKM6TOk_ig-IO9ec',
                label: 'AI 多模態導覽員「璃兒」',
            },
        ],
    },
    {
        id: 'lantern-festival-2024',
        title: '2025 中臺灣燈會影像辨識互動裝置',
        subtitle: 'Central Taiwan Lantern Festival Interactive Installation',
        role: '互動工程師',
        period: '2024.12 - 2025.02',
        tags: ['Computer Vision', 'Interactive', 'Installation'],
        summary: '為中臺灣燈會開發大規模影像辨識互動裝置，提供萬人級即時互動體驗。',
        ownership: 'company',
    },
    {
        id: 'smart-ops-platform',
        title: '智慧營運平台',
        subtitle: 'Smart Operations Platform',
        role: '主導開發工程師',
        period: '2025.03 - 2026.01',
        tags: ['IoT'],
        summary: '主導開發智慧營運平台，包含管理平台、工作人員管理 APP、人流偵測系統及活動園區導覽地圖。',
        ownership: 'company',
    },
    {
        id: 'lantern-2026-interactive',
        title: '2026 中臺灣燈會 民政局燈區互動裝置',
        subtitle: '2026 Central Taiwan Lantern Festival Interactive Zone',
        role: '互動工程師',
        period: '2025.11 - 2026.01',
        tags: ['Interactive', 'Installation', 'IoT'],
        summary: '為 2026 中臺灣燈會民政局燈區開發互動裝置。',
        ownership: 'company',
    },
    {
        id: 'dajia-stream-ar',
        title: '大甲溪 AR 互動學習平台',
        subtitle: 'Dajia Stream AR Interactive Learning Platform',
        role: '開發工程師',
        period: '2020.11 - 2021.06',
        tags: ['AR', 'Education', 'Unity'],
        summary: '結合擴增實境技術，為大甲溪流域開發互動學習平台，提升環境教育成效。',
        ownership: 'school',
    },
    {
        id: 'wanda-powerplant',
        title: '萬大發電廠環境教育場域',
        subtitle: 'Wanda Power Plant Environmental Education',
        role: '開發工程師',
        period: '2022.09 - 2023.11',
        tags: ['Education', 'Interactive', 'VR'],
        summary: '為萬大發電廠打造環境教育互動場域，結合數位技術提升學習體驗。',
        ownership: 'school',
    },
    {
        id: 'vr-teaching',
        title: '虛擬實境教學應用教材開發',
        subtitle: 'VR Teaching Material Development',
        role: '開發工程師',
        period: '2022.03 - 2024.06',
        tags: ['VR', 'Education', 'Unity'],
        summary: '虛擬實境教學應用教材開發與教學實施計畫，探索 VR 在教育中的應用。三案教材上架教育大市集。',
        results: ['三案教材上架教育大市集'],
        ownership: 'school',
        links: [
            {
                type: 'youtube',
                url: 'https://youtu.be/ZESwRr7AqBA?si=GQvW-0CfhKlukB6M',
                label: '111年虛擬實境教學應用教材開發與教學實施計畫- 野生動物生態系',
            },
            {
                type: 'youtube',
                url: 'https://www.youtube.com/watch?v=sWjb-KU0bnI',
                label: '112年虛擬實境教學應用教材開發與教學實施計畫- 電磁大挑戰',
            },
            {
                type: 'youtube',
                url: 'https://www.youtube.com/watch?v=2Ls3vzczqQc',
                label: '113年虛擬實境教學應用教材開發與教學實施計畫- 光合之旅',
            },
        ],
    },
    {
        id: 'cms-mr-guide',
        title: 'CMS 風格的 MR 導覽平台',
        subtitle: 'CMS-style MR Guide Platform',
        role: '開發工程師',
        period: '2023.06 - 2024.06',
        tags: ['MR', 'CMS', 'Unity'],
        summary: '開發可透過 CMS 管理內容的混合實境導覽平台，降低非技術人員的內容管理門檻。',
        ownership: 'school',
    },
];

export const projects: Project[] = rawProjects.map((project) => {
    if (project.period.includes('now')) {
        const date = new Date();
        const current = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`;
        return { ...project, period: project.period.replace('now', current) };
    }
    return project;
});

// Newest first, by start date ("YYYY.MM" sorts correctly as text).
export const schoolProjects = projects
    .filter((project) => project.ownership === 'school')
    .sort((a, b) => b.period.localeCompare(a.period));
export const personalProjects = projects.filter((project) => project.ownership === 'personal');
export const companyProjects = projects.filter((project) => project.ownership === 'company');
export const detailProjects = [...personalProjects, ...schoolProjects];

/** Representative work shown on the home page, in this order. */
export const homeProjects = [
    'rag-defense-agent',
    'ai-guide-liv3r',
    'wedding-photo-booth',
    'central-control-system',
].flatMap((id) => projects.filter((project) => project.id === id));
