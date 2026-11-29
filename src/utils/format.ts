export function displayDate(value: string): string {
    return value.replaceAll(' - ', ' – ');
}

export function titleText(value: string): string {
    return value.replaceAll('-', '\u2011');
}

export function tidyCopy(text: string): string {
    return text.replace(/[ \t\u3000]+(?=。)/g, '').replace(/[ \t]{2,}/g, ' ').trim();
}

export function paragraphs(text: string): string[] {
    return tidyCopy(text)
        .split(/\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
}

export function scrollToId(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

export function youtubeId(url: string): string | null {
    const match = url.match(
        /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|watch\?v=|watch\?.+&v=))([^&#?/]+)/,
    );
    return match?.[1] ?? null;
}

export function publicUrl(src: string): string {
    if (/^https?:\/\//.test(src)) return src;
    return `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`;
}
