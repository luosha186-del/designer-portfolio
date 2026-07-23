"use client";

import { useEffect, useState } from "react";
import { defaultContent, type Project, type SiteContent } from "../content";

const emptyProject = (): Project => ({ id: crypto.randomUUID(), title: "新作品", type: "项目类型", year: String(new Date().getFullYear()), color: "blue", detail: "", cover: "", images: [] });

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [status, setStatus] = useState("");
  const load = async () => {
    const response = await fetch("/api/content");
    if (response.ok) setContent(await response.json());
  };
  useEffect(() => { load(); }, []);

  const login = async (event: React.FormEvent) => {
    event.preventDefault(); setStatus("登录中…");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
    if (response.ok) { setLoggedIn(true); setPassword(""); setStatus(""); await load(); } else setStatus("密码不正确，请重试。");
  };
  const save = async () => {
    setStatus("保存中…");
    const response = await fetch("/api/content", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(content) });
    if (response.status === 401) { setLoggedIn(false); setStatus("登录已过期，请重新登录。"); return; }
    setStatus(response.ok ? "已保存，前台内容已更新。" : "保存失败，请稍后再试。");
  };
  const updateProject = (index: number, patch: Partial<Project>) => setContent((value) => ({ ...value, projects: value.projects.map((project, i) => i === index ? { ...project, ...patch } : project) }));
  const upload = async (file: File, index: number) => {
    setStatus(`正在上传 ${file.name}…`);
    const form = new FormData(); form.append("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: form });
    if (!response.ok) { setStatus("图片上传失败。"); return; }
    const { url } = await response.json() as { url: string };
    const project = content.projects[index];
    updateProject(index, { cover: project.cover || url, images: [...project.images, url] });
    setStatus("图片已上传，点击“保存全部修改”完成发布。");
  };

  if (!loggedIn) return <main className="admin-login"><form onSubmit={login}><span>LIN MO / CMS</span><h1>作品集后台</h1><p>输入管理密码后编辑文案与图片。</p><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="管理密码" autoFocus required /><button type="submit">进入后台</button><small>{status}</small><a href="/">← 返回网站</a></form></main>;

  return <main className="admin-shell">
    <header className="admin-header"><div><span>LIN MO / CMS</span><h1>内容管理</h1></div><div><a href="/" target="_blank">查看网站 ↗</a><button onClick={save}>保存全部修改</button></div></header>
    <p className="admin-status" role="status">{status}</p>
    <section className="admin-section"><h2>首页文案</h2><div className="admin-fields">
      <label>首屏标题<input value={content.heroTitle} onChange={(e) => setContent({ ...content, heroTitle: e.target.value })} /></label>
      <label>首屏强调文字<input value={content.heroAccent} onChange={(e) => setContent({ ...content, heroAccent: e.target.value })} /></label>
      <label className="wide">首屏介绍<textarea value={content.heroIntro} onChange={(e) => setContent({ ...content, heroIntro: e.target.value })} /></label>
      <label className="wide">关于我重点文案<textarea value={content.aboutLead} onChange={(e) => setContent({ ...content, aboutLead: e.target.value })} /></label>
      <label className="wide">关于我介绍<textarea value={content.aboutBody} onChange={(e) => setContent({ ...content, aboutBody: e.target.value })} /></label>
      <label>联系邮箱<input type="email" value={content.email} onChange={(e) => setContent({ ...content, email: e.target.value })} /></label>
    </div></section>
    <section className="admin-section"><div className="admin-section-title"><div><h2>作品管理</h2><p>每个作品可上传多张图片，第一张作为封面。</p></div><button onClick={() => setContent({ ...content, projects: [...content.projects, emptyProject()] })}>＋ 添加作品</button></div>
      <div className="admin-projects">{content.projects.map((project, index) => <article className="admin-project" key={project.id}>
        <div className="admin-project-head"><strong>{String(index + 1).padStart(2, "0")} / {project.title}</strong><div><button disabled={index === 0} onClick={() => setContent({ ...content, projects: content.projects.map((p, i, all) => i === index - 1 ? all[index] : i === index ? all[index - 1] : p) })}>↑</button><button disabled={index === content.projects.length - 1} onClick={() => setContent({ ...content, projects: content.projects.map((p, i, all) => i === index + 1 ? all[index] : i === index ? all[index + 1] : p) })}>↓</button><button className="danger" onClick={() => setContent({ ...content, projects: content.projects.filter((_, i) => i !== index) })}>删除</button></div></div>
        <div className="admin-fields"><label>作品名称<input value={project.title} onChange={(e) => updateProject(index, { title: e.target.value })} /></label><label>年份<input value={project.year} onChange={(e) => updateProject(index, { year: e.target.value })} /></label><label className="wide">类型<input value={project.type} onChange={(e) => updateProject(index, { type: e.target.value })} /></label><label className="wide">项目介绍<textarea value={project.detail} onChange={(e) => updateProject(index, { detail: e.target.value })} /></label></div>
        <div className="image-manager"><div className="image-list">{project.images.map((image, imageIndex) => <div className="admin-thumb" key={image}><img src={image} alt="" /><span>{imageIndex === 0 ? "封面" : String(imageIndex + 1)}</span><button onClick={() => { const images = project.images.filter((_, i) => i !== imageIndex); updateProject(index, { images, cover: images[0] || "" }); }} aria-label="删除图片">×</button></div>)}</div><label className="upload-button">＋ 上传图片<input type="file" accept="image/*" multiple onChange={(e) => [...(e.target.files || [])].reduce((promise, file) => promise.then(() => upload(file, index)), Promise.resolve())} /></label></div>
      </article>)}</div>
    </section>
    <div className="admin-savebar"><span>{status || "修改完成后记得保存"}</span><button onClick={save}>保存全部修改</button></div>
  </main>;
}
