import type { ReactNode } from 'react';

export default function SectionHead({
    index,
    kicker,
    title,
    action,
}: {
    index: string;
    kicker: string;
    title: string;
    action?: ReactNode;
}) {
    return (
        <div className="section-head reveal">
            <div>
                <p className="kicker">
                    <span className="kicker-index">{index}</span>
                    <span lang="en">{kicker}</span>
                </p>
                <h2>{title}</h2>
            </div>
            {action}
        </div>
    );
}
