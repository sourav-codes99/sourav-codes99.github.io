import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://souravious.me/",
    title: "souravmohonbiswas",
    description:
      "Sourav Mohon Biswas: CSE undergrad at Leading University, Undergraduate Research Assistant at DeepNet Lab, AI/ML & NLP researcher, programmer and public speaker from Sylhet, Bangladesh.",
    author: "Sourav Mohon Biswas",
    profile: "https://www.linkedin.com/in/souravmohonbiswas/",
    // No file in public/ with this name, so the generated /og.png is used.
    ogImage: "og-image.jpg",
    lang: "en",
    timezone: "Asia/Dhaka",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/sourav-codes99" },
    { name: "linkedin", url: "https://www.linkedin.com/in/souravmohonbiswas/" },
    { name: "mail", url: "mailto:souravmohonbiswas99@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
