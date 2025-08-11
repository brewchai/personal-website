// components/blog/TagPill.tsx
import { Badge } from '@/components/ui/badge';
export default function TagPill({ tag }: { tag: string }) {
    return <Badge>{tag}</Badge>;
}
