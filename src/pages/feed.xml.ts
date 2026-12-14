import type { APIContext } from 'astro';
import { feed } from '@/lib/feed';

// /feed.xml is the URL the old Jekyll site published; keep it for existing subscribers.
export const GET = (context: APIContext) => feed(context);
