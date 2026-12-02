import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import YukinaConfig from "../../yukina.config";
import { GetSortedPosts } from "../utils/content";
import { IdToSlug } from "../utils/hash";
import { sitePath } from "../utils/url";

export const GET: APIRoute = async ({ site }) => {
  const posts = await GetSortedPosts();
  return rss({
    title: YukinaConfig.title,
    description: YukinaConfig.description,
    site: new URL(sitePath("/"), site),
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.published,
      link: new URL(sitePath(`/posts/${IdToSlug(id)}/`), site).href,
    })),
  });
};
