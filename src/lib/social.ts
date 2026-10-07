// ============= The club's public social profiles =============
// Single source of truth so every page links to the same addresses.

export const FACEBOOK_URL = "https://www.facebook.com/TheEnglishClubAlex";
export const INSTAGRAM_URL = "https://www.instagram.com/__theenglishclub__/";

export type SocialKey = "facebook" | "instagram";

export const SOCIAL_LINKS: {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
}[] = [
  { key: "facebook", label: "Facebook", handle: "TheEnglishClubAlex", href: FACEBOOK_URL },
  { key: "instagram", label: "Instagram", handle: "@__theenglishclub__", href: INSTAGRAM_URL },
];
