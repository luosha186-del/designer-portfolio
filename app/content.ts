export type Project = {
  id: string;
  title: string;
  type: string;
  year: string;
  color: string;
  detail: string;
  cover: string;
  images: string[];
};

export type SiteContent = {
  heroTitle: string;
  heroAccent: string;
  heroIntro: string;
  aboutLead: string;
  aboutBody: string;
  email: string;
  projects: Project[];
};

export const defaultContent: SiteContent = {
  heroTitle: "让好想法，拥有",
  heroAccent: "被看见的样子。",
  heroIntro: "你好，我是林默，一名独立设计师。我把策略、叙事与视觉揉在一起，创造清晰而有温度的品牌体验。",
  aboutLead: "我相信设计不是装饰，而是一种让复杂问题变得清楚、让人与品牌靠得更近的方法。",
  aboutBody: "过去 8 年，我与文化、生活方式和科技团队一起工作，从品牌定位、视觉系统到数字产品落地。我的工作方式保持开放：先倾听，找到真正的问题，再用足够准确、也足够有性格的方式回应。",
  email: "hello@linmo.design",
  projects: [
    { id: "tide", title: "潮汐 TIDE", type: "品牌策略 · 视觉识别", year: "2026", color: "blue", detail: "为城市青年旅宿建立从品牌定位、视觉识别到空间触点的一致体验。", cover: "/project-tide.png", images: ["/project-tide.png"] },
    { id: "morrow", title: "Morrow", type: "数字产品 · 交互体验", year: "2025", color: "pink", detail: "重新梳理创作者从灵感收集到交付的完整工作流，减少切换与信息负担。", cover: "/project-morrow.png", images: ["/project-morrow.png"] },
    { id: "zhuli", title: "竹里 ZHULI", type: "包装设计 · 艺术指导", year: "2025", color: "green", detail: "用当代材料与克制的东方语言，为新茶品牌建立温暖而鲜明的包装系统。", cover: "/project-zhuli.png", images: ["/project-zhuli.png"] },
  ],
};
