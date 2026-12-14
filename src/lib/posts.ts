import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const ID = /^(\d{4})-(\d{2})-(\d{2})-(.+)$/;

/** Splits a post id (file name) into the parts of its legacy Jekyll URL. */
export function postParams(post: Post) {
  const m = ID.exec(post.id);
  if (!m) throw new Error(`Post file name must be YYYY-MM-DD-slug: ${post.id}`);
  const [, year, month, day, slug] = m;
  return { year, month, day, slug };
}

/** /blog/YYYY/MM/DD/slug/ — identical to the old Jekyll permalinks. */
export function postUrl(post: Post) {
  const { year, month, day, slug } = postParams(post);
  return `/blog/${year}/${month}/${day}/${slug}/`;
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.id.localeCompare(a.id));
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function getAllTags(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
