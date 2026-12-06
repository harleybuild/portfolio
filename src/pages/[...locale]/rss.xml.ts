import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import { LOCALES, localeParam } from "@/utils/locale";
import config from "@/config";

export function getStaticPaths() {
  return LOCALES.map(locale => ({
    params: { locale: localeParam(locale) },
  }));
}

export async function GET({ params }: { params: { locale?: string } }) {
  const locale = params.locale ?? config.site.lang;
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts, locale);

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: config.site.url,
    items: sortedPosts.map(({ data, id, filePath }) => ({
      link: getPostUrl(id, filePath, locale),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
  });
}
