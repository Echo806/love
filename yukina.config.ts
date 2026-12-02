import I18nKeys from "./src/locales/keys";
import type { Configuration } from "./src/types/config";

const YukinaConfig: Configuration = {
  title: "love",
  subTitle: "生活和学习的随手记",
  brandTitle: "love",
  description: "Echo806 的个人博客，写生活、学习和折腾电脑的记录。",
  site: "https://echo806.github.io",
  locale: "zh-CN",
  navigators: [
    { nameKey: I18nKeys.nav_bar_home, href: "/" },
    { nameKey: I18nKeys.nav_bar_archive, href: "/archive/" },
    { nameKey: I18nKeys.nav_bar_about, href: "/about/" },
    { nameKey: I18nKeys.nav_bar_github, href: "https://github.com/Echo806/love" },
  ],
  username: "Echo806",
  sign: "写点最近折腾的事。",
  avatarUrl: "/avatar.webp",
  socialLinks: [
    { icon: "line-md:github-loop", link: "https://github.com/Echo806", label: "GitHub" },
    { icon: "heroicons:home", link: "https://echo806.github.io/", label: "主博客" },
  ],
  maxSidebarCategoryChip: 6,
  maxSidebarTagChip: 12,
  maxFooterCategoryChip: 6,
  maxFooterTagChip: 24,
  banners: ["/images/valley.webp", "/uploads/station.webp"],
  slugMode: "RAW",
  bannerStyle: "LOOP",
};

export default YukinaConfig;
