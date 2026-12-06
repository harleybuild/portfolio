import type { CollectionEntry } from "astro:content";
import { postFilter } from "./postFilter";
import { getEntryLocale } from "./locale";

/**
 * Returns posts that are eligible to be shown to users, sorted by “last updated”
 * descending (uses `modDatetime` when present, otherwise `pubDatetime`).
 *
 * Note: filtering respects drafts and scheduled posts via `postFilter()`.
 * When a locale is passed, only that locale's posts are returned; a post
 * without a translation appears only in its own language, never as an
 * empty shell in the other one.
 */
export function getSortedPosts(
  posts: CollectionEntry<"posts">[],
  locale: string
) {
  return posts
    .filter(post => getEntryLocale(post.id) === locale)
    .filter(postFilter)
    .sort(
      (a, b) =>
        Math.floor(
          new Date(b.data.modDatetime ?? b.data.pubDatetime).getTime() / 1000
        ) -
        Math.floor(
          new Date(a.data.modDatetime ?? a.data.pubDatetime).getTime() / 1000
        )
    );
}
