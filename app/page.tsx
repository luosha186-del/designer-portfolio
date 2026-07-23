"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { defaultContent, type Project, type SiteContent } from "./content";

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

function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = project.images.length ? project.images : [project.cover];
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setCurrent((value) => (value + 1) % images.length);
      if (event.key === "ArrowLeft") setCurrent((value) => (value - 1 + images.length) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [images.length, onClose]);
  return (
    <div className="gallery" role="dialog" aria-modal="true" aria-label={`${project.title} 图片画廊`}>
      <header><div><span>{project.type}</span><h2>{project.title}</h2></div><button onClick={onClose} aria-label="关闭画廊">关闭 ×</button></header>
      <div className="gallery-stage">
        {/* Uploaded images are served by the site's own media endpoint. */}
        <img src={images[current]} alt={`${project.title} 作品图 ${current + 1}`} />
        {images.length > 1 && <>
          <button className="gallery-prev" onClick={() => setCurrent((current - 1 + images.length) % images.length)} aria-label="上一张">←</button>
          <button className="gallery-next" onClick={() => setCurrent((current + 1) % images.length)} aria-label="下一张">→</button>
        </>}
      </div>
      <footer><p>{project.detail}</p><span>{String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></footer>
    </div>
  );
}

export default function Home() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [gallery, setGallery] = useState<Project | null>(null);
  useEffect(() => {
    fetch("/api/content").then((response) => response.ok ? response.json() : defaultContent).then(setContent).catch(() => setContent(defaultContent));
  }, []);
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
          <h1>{content.heroTitle}<br /><span>{content.heroAccent}</span></h1>
          <p className="hero-intro">{content.heroIntro}</p>
          <a className="primary-button" href="#work">浏览精选作品</a>
          <div className="hero-note note-left">清晰，但不无聊</div><div className="hero-note note-right">为人，也为生意</div>
          <div className="work-ribbon" aria-label="精选项目预览">
            {content.projects.slice(0, 3).map((project) => <button className="ribbon-card" key={project.id} onClick={() => setGallery(project)}><Image src={project.cover} alt={`${project.title} 项目视觉`} fill sizes="280px" unoptimized={project.cover.startsWith("/api/")} /></button>)}
          </div>
        </section>
      </div>

      <section className="work section-shell" id="work">
        <header className="section-heading"><div><span>01 / WORKS</span><h2>选择一些<br /><em>值得记住的作品</em></h2></div><p>点击每个作品，进入由一张张大图组成的完整项目画廊。</p></header>
        <div className="project-grid">
          {content.projects.map((project, index) => (
            <article className={`project-card ${project.color} ${index === content.projects.length - 1 && index % 2 === 0 ? "green" : ""}`} key={project.id}>
              <button className="project-open" type="button" onClick={() => setGallery(project)} aria-label={`打开 ${project.title} 图片画廊`}>
                <div className="project-image"><Image src={project.cover} alt={`${project.title} 项目展示`} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized={project.cover.startsWith("/api/")} /><span className="image-hint">打开画廊</span></div>
                <div className="project-info"><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{project.title}</h3><p>{project.type}</p></div><span>{project.year}</span></div>
                <span className="project-toggle"><span>查看全部图片</span><span aria-hidden="true">↗</span></span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-portrait"><Image src="/portrait-illustration-v2.png" alt="林默的手绘人物肖像" fill sizes="(max-width: 760px) 100vw, 45vw" priority /></div>
        <div className="about-content"><span className="section-index">02 / ABOUT</span><p className="hello">Hey,</p><h2>关于我，<br />以及我如何工作。</h2><p className="about-lead">{content.aboutLead}</p><p>{content.aboutBody}</p><div className="service-list"><span>品牌策略</span><span>视觉识别</span><span>数字产品</span><span>艺术指导</span></div></div>
      </section>

      <section className="process section-shell"><span className="section-index">03 / PROCESS</span><h2>一起把事情<br /><em>做对，也做好看。</em></h2><div className="process-list">
        <article><span>01</span><h3>理解</h3><p>从目标、受众与语境出发，找到最值得解决的核心问题。</p></article><article><span>02</span><h3>定义</h3><p>把洞察收束成清晰策略，让每个设计决定都有依据。</p></article><article><span>03</span><h3>创造</h3><p>探索视觉语言与体验细节，建立可延展的完整系统。</p></article><article><span>04</span><h3>落地</h3><p>陪伴实现与上线，让好的概念在真实世界里依然成立。</p></article>
      </div></section>
      <footer id="contact"><div className="footer-inner section-shell"><span>04 / HELLO</span><p>有一个好问题，<br />或一个还没成形的想法？</p><a href={`mailto:${content.email}`}>一起聊聊。</a><div className="footer-meta"><span>{content.email}</span><div><a href="#">Instagram</a><a href="#">Behance</a><a href="#">LinkedIn</a></div><span>© 2026 LIN MO</span></div></div></footer>
      {gallery && <Gallery project={gallery} onClose={() => setGallery(null)} />}
    </main>
  );
}
