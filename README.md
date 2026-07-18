# 林默 — 设计师个人网站

一个适合品牌、视觉与数字产品设计师的响应式个人作品集。

## 本地运行

需要 Node.js 22.13 或更新版本。

```bash
npm install
npm run dev
```

提交改动前运行：

```bash
npm run build
```

## 内容修改

- 姓名、介绍、项目与联系信息：`app/page.tsx`
- 颜色、字体、排版与移动端样式：`app/globals.css`
- 浏览器标题与搜索摘要：`app/layout.tsx`

项目数据集中在 `app/page.tsx` 顶部的 `projects` 数组中。复制一个对象即可增加案例；修改 `title`、`type`、`year` 与 `description` 即可替换内容。

## 发布

推送到 GitHub 后，可将仓库接入常见的自动部署平台；当前项目也保留了 Sites 的部署配置。
