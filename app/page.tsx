"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const projects = [
  { index: "01", title: "潮汐 TIDE", type: "品牌策略 · 视觉识别", year: "2026", image: "/project-tide.png", color: "blue", detail: "为城市青年旅宿建立从品牌定位、视觉识别到空间触点的一致体验。" },
  { index: "02", title: "Morrow", type: "数字产品 · 交互体验", year: "2025", image: "/project-morrow.png", color: "pink", detail: "重新梳理创作者从灵感收集到交付的完整工作流，减少切换与信息负担。" },
  { index: "03", title: "竹里 ZHULI", type: "包装设计 · 艺术指导", year: "2025", image: "/project-zhuli.png", color: "green", detail: "用当代材料与克制的东方语言，为新茶品牌建立温暖而鲜明的包装系统。" },
];

function LocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>上海时间 {time}</span>;
}

export default function Home() {
  const [openProject, setOpenProject] = useState<string | null>(null);
  return (
    <main id="top">
      <div className="page-frame">
        <nav className="nav" aria-label="主导航">
          <a className="logo" href="#top">LIN MO.</a>
          <div className="nav-links"><a href="#work">作品</a><a href="#about">关于</a><a href="#contact">联系</a></div>
          <div className="nav-status"><span className="available">接受合作</span><LocalTime /></div>
        </nav>

        <section className="hero">
          <div className="hero-pill">品牌设计 · 数字体验 · 艺术指导</div>
          <h1>让好想法，<br />拥有<span>被看见的样子。</span></h1>
          <p className="hero-intro">你好，我是林默，一名独立设计师。<br />我把策略、叙事与视觉揉在一起，创造清晰而有温度的品牌体验。</p>
          <a className="primary-button" href="#work">浏览精选作品</a>
          <div className="hero-note note-left">清晰，但不无聊</div>
          <div className="hero-note note-right">为人，也为生意</div>
          <div className="work-ribbon" aria-label="精选项目预览">
            {projects.map((project) => <div className="ribbon-card" key={project.title}><Image src={project.image} alt={`${project.title} 项目视觉`} fill sizes="280px" /></div>)}
          </div>
        </section>
      </div>

      <section className="work section-shell" id="work">
        <header className="section-heading"><div><span>01 / WORKS</span><h2>选择一些<br /><em>值得记住的作品</em></h2></div><p>从品牌的第一句话，到产品里的每一次点击。以下项目展示了我如何把模糊的问题，变成具体而鲜明的体验。</p></header>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.color} ${openProject === project.title ? "is-open" : ""}`} key={project.title}>
              <div className="project-image"><Image src={project.image} alt={`${project.title} 项目展示`} fill sizes="(max-width: 760px) 100vw, 50vw" /><span className="image-hint">探索项目</span></div>
              <div className="project-info"><span>{project.index}</span><div><h3>{project.title}</h3><p>{project.type}</p></div><span>{project.year}</span></div>
              <button className="project-toggle" type="button" aria-expanded={openProject === project.title} onClick={() => setOpenProject(openProject === project.title ? null : project.title)}>
                <span>{openProject === project.title ? "收起项目" : "了解更多"}</span><span aria-hidden="true">{openProject === project.title ? "−" : "+"}</span>
              </button>
              <div className="project-detail" aria-hidden={openProject !== project.title}><p>{project.detail}</p><a href="#contact">讨论类似项目</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-portrait"><Image src="/portrait-illustration-v2.png" alt="林默的手绘人物肖像" fill sizes="(max-width: 760px) 100vw, 45vw" priority /></div>
        <div className="about-content">
          <span className="section-index">02 / ABOUT</span>
          <p className="hello">Hey,</p>
          <h2>关于我，<br />以及我如何工作。</h2>
          <p className="about-lead">我相信设计不是装饰，而是一种让复杂问题变得清楚、让人与品牌靠得更近的方法。</p>
          <p>过去 8 年，我与文化、生活方式和科技团队一起工作，从品牌定位、视觉系统到数字产品落地。我的工作方式保持开放：先倾听，找到真正的问题，再用足够准确、也足够有性格的方式回应。</p>
          <div className="service-list"><span>品牌策略</span><span>视觉识别</span><span>数字产品</span><span>艺术指导</span></div>
        </div>
      </section>

      <section className="process section-shell">
        <span className="section-index">03 / PROCESS</span>
        <h2>一起把事情<br /><em>做对，也做好看。</em></h2>
        <div className="process-list">
          <article><span>01</span><h3>理解</h3><p>从目标、受众与语境出发，找到最值得解决的核心问题。</p></article>
          <article><span>02</span><h3>定义</h3><p>把洞察收束成清晰策略，让每个设计决定都有依据。</p></article>
          <article><span>03</span><h3>创造</h3><p>探索视觉语言与体验细节，建立可延展的完整系统。</p></article>
          <article><span>04</span><h3>落地</h3><p>陪伴实现与上线，让好的概念在真实世界里依然成立。</p></article>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-inner section-shell">
          <span>04 / HELLO</span><p>有一个好问题，<br />或一个还没成形的想法？</p>
          <a href="mailto:hello@linmo.design">一起聊聊。</a>
          <div className="footer-meta"><span>hello@linmo.design</span><div><a href="#">Instagram</a><a href="#">Behance</a><a href="#">LinkedIn</a></div><span>© 2026 LIN MO</span></div>
        </div>
      </footer>
    </main>
  );
}
