import { useEffect, useRef, useState } from 'react';
import { announcements, type Announcement } from '../data/announcements';

const typeLabel: Record<Announcement['type'], string> = {
    info: '公告',
    warning: '注意',
    important: '重要',
};

export default function Announcements() {
    const visible = announcements.filter((item) => item.visible);
    const [dismissed, setDismissed] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const open = visible.length > 0 && !dismissed;

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setDismissed(true);
        };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    if (!open) return null;

    return (
        <div className="announce-overlay">
            <div className="announce-panel" role="dialog" aria-modal="true" aria-labelledby="announce-title">
                {visible.map((announcement, index) => (
                    <article
                        key={announcement.id}
                        className={`announce-card announce-${announcement.type}`}
                    >
                        <header>
                            <p className={`announce-label ${announcement.type}`}>{typeLabel[announcement.type]}</p>
                            {announcement.date && <p className="announce-date">{announcement.date}</p>}
                        </header>
                        <h2 id={index === 0 ? 'announce-title' : undefined}>{announcement.title}</h2>
                        {announcement.paragraphs.map((paragraph, paragraphIndex) => (
                            <p key={paragraphIndex}>{paragraph}</p>
                        ))}
                        {announcement.footerNote && <p className="announce-note">{announcement.footerNote}</p>}
                    </article>
                ))}
                <button
                    ref={closeRef}
                    type="button"
                    className="announce-dismiss"
                    onClick={() => setDismissed(true)}
                >
                    我知道了
                </button>
            </div>
        </div>
    );
}
