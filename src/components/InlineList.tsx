export default function InlineList({ items }: { items: string[] }) {
    return (
        <ul className="inline-list">
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}
