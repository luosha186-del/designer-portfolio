const projects = [
  {
    index: "01",
    title: "潮汐 TIDE",
    type: "品牌策略 · 视觉识别",
    year: "2026",
    description: "为城市青年旅宿打造一套会呼吸的品牌系统，从空间导视延伸到数字体验。",
    className: "project-tide",
  },
  {
    index: "02",
    title: "Morrow",
    type: "产品设计 · 交互体验",
    year: "2025",
    description: "重构独立创作者的工作流，让灵感、计划与交付自然发生在同一处。",
    className: "project-morrow",
  },
  {
    index: "03",
    title: "竹里 ZHULI",
    type: "包装设计 · 艺术指导",
    year: "2025",
    description: "用当代语言重新讲述东方茶事，在克制的材质里保留手工温度。",
    className: "project-zhuli",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="主导航">
        <a className="wordmark" href="#top" aria-label="返回首页">林默<span>®</span></a>
        <div className="nav-links">
          <a href="#work">作品</a>
          <a href="#about">关于</a>
          <a href="#contact">联系</a>
        </div>
        <span className="availability"><i /> 上海 · 可合作</span>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow">独立设计师 / 艺术指导</div>
        <h1>把复杂的事，<br />设计得<span className="serif">简单而动人。</span></h1>
        <div className="hero-bottom">
          <p>我叫林默，专注品牌与数字体验。<br />用清晰的策略，创造经得起时间的视觉表达。</p>
          <a className="round-link" href="#work" aria-label="查看精选作品"><span>查看作品</span><b>↘</b></a>
        </div>
        <div className="hero-mark" aria-hidden="true"><span>LM</span></div>
      </section>

      <section className="work shell" id="work">
        <header className="section-head">
          <span>精选作品</span>
          <span>2023—2026</span>
          <span>向下浏览 ↓</span>
        </header>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className={`project-visual ${project.className}`}>
                <span className="project-number">{project.index}</span>
                <div className="visual-art" aria-hidden="true">
                  <i /><b /><em />
                </div>
                <span className="view-label">VIEW CASE</span>
              </div>
              <div className="project-meta">
                <div><h2>{project.title}</h2><p>{project.type}</p></div>
                <p className="project-copy">{project.description}</p>
                <span>{project.year}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about shell" id="about">
        <div className="about-label">关于我 / ABOUT</div>
        <div className="about-copy">
          <p>我相信好的设计不是装饰，<br />而是找到问题最准确的表达。</p>
          <div className="about-detail">
            <p>过去 8 年，我与文化、生活方式和科技领域的团队合作，从品牌定位到产品落地，建立一致、鲜明且有生命力的体验。</p>
            <div className="services"><span>品牌策略</span><span>视觉系统</span><span>数字产品</span><span>艺术指导</span></div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="shell footer-inner">
          <div className="footer-kicker">有一个有趣的想法？</div>
          <a className="contact-link" href="mailto:hello@linmo.design">一起聊聊。<span>↗</span></a>
          <div className="footer-row">
            <span>hello@linmo.design</span>
            <div><a href="#">Instagram</a><a href="#">Behance</a><a href="#">LinkedIn</a></div>
            <span>© 2026 LIN MO</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
