import { paragraphs } from '../utils/format';

export default function Prose({ text }: { text: string }) {
    return (
        <div className="prose">
            {paragraphs(text).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>
    );
}
