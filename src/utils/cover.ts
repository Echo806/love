import type { CollectionEntry } from "astro:content";
import { sitePath } from "./url";
import { GetIndexFromSlugID } from "./hash";
import YukinaConfig from "../../yukina.config";

/**
 * Retrieves the cover URL for an unspecified entry based on the provided ID.
 *
 * @param id - The unique identifier for the entry.
 * @returns The URL of the corresponding cover image.
 */
export function GetCoverURLForUnspecifiedEntry(id: string): string {
  const index = GetIndexFromSlugID(id, YukinaConfig.banners.length);
  return sitePath(YukinaConfig.banners[index]);
}

export function postCover(entry: CollectionEntry<"posts">): string {
  if (entry.data.cover) return sitePath(entry.data.cover);
  return entry.data.preview?.src ?? GetCoverURLForUnspecifiedEntry(entry.id);
}
