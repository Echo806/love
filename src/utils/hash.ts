import YukinaConfig from "../../yukina.config";
import CryptoJS from "crypto-js";

/**
 * Converts a given slug to a hashed slug or returns the raw slug based on the configuration.
 *
 * @param slug - The input slug to be converted.
 * @returns The hashed slug if the configuration mode is "HASH", otherwise the raw slug.
 */
export function IdToSlug(slug: string): string {
  switch (YukinaConfig.slugMode) {
    case "HASH": {
      const hash = CryptoJS.SHA256(slug);
      const hasedSlug = hash.toString(CryptoJS.enc.Hex).slice(0, 8);
      return hasedSlug;
    }
    case "RAW":
      return slug;
    default:
      return slug;
  }
}

// Reduce each step so long filenames also resolve to a valid banner.
export function GetIndexFromSlugID(id: string, listLength: number): number {
  let index = 0;
  for (const character of id) {
    index = (index * 31 + character.charCodeAt(0)) % listLength;
  }
  return index;
}
