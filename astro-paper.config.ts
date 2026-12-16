import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://harleybuild.github.io/",
    title: "Harley — Cloud-Native Engineer & Web Developer",
    description: "Backend and cloud engineer, 12 years in. Eight years running IaaS at a leading cloud vendor. Now building RelayOps and Local Video Studio.",
    author: "Harley",
    profile: "https://github.com/harleybuild",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
    googleVerification: "X4A1AtnqBEApRIKbrS8U5S8FEeeN2C5nmzM54USSN44",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/harleybuild" },
    { name: "mail",     url: "mailto:harleyinfra7@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});