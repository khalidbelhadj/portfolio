import { getCollection } from "astro:content";

/** All posts, newest first. Drafts only show up on the dev server. */
export async function getPosts() {
  const posts = await getCollection(
    "posts",
    (p) => import.meta.env.DEV || !p.data.draft,
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
