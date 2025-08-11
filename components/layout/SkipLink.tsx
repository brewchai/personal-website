// components/layout/SkipLink.tsx
export default function SkipLink() {
    return (
        <a
            href="#content"
            className="fixed left-2 top-2 z-50 -translate-y-20 focus:translate-y-0 rounded-md bg-accent px-3 py-2 text-black focus:outline-none"
        >
            Skip to content
        </a>
    );
}
