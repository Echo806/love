---
title: "在 love 写下一篇文章"
published: 2026-12-02
description: "从首页的站台封面说起，记下文章和附件放在哪里，改完又是怎么上线的。"
category: 建站
tags: [博客, GitHub Pages]
cover: /uploads/station.webp
---

首页那张有蓝色笔记本的站台图，在仓库里叫 `public/uploads/station.webp`，在浏览器里却要打开 `/love/uploads/station.webp`。我把新博客放在了单独的 `love` 仓库，GitHub Pages 给它分到的地址就是主站下面的 `/love/`。以后传图，最容易漏掉的就是这一段。

## 文件都放在哪儿

```text
love/
├── src/contents/posts/       每篇文章一个 .md 文件
├── src/contents/specs/       关于页在这里，叫 about.md
├── public/uploads/          文章用的图片、PDF 和附件
├── public/images/           首页的山谷横幅
├── public/avatar.webp       侧栏头像
├── yukina.config.ts         站名、签名、导航和横幅列表
├── astro.config.mjs         域名和 /love/ 路径
└── .github/workflows/deploy.yml   自动发布
```

这篇的源文件叫 `keeping-love.md`。改正文只要改它。换首页签名就改 `yukina.config.ts` 里的 `sign`。主题的颜色在 `src/components/GlobalStyles.astro`，正文和代码块的样式在 `src/styles/markdown.css`。

## 下一篇，直接在 GitHub 写

进文章目录，点 **Add file → Create new file**，文件名填 `evening-walk.md`。我习惯用短英文文件名，这样能直接记住文章地址，标题照常用中文。[打开文章目录](https://github.com/Echo806/love/tree/main/src/contents/posts)

```markdown
---
title: "傍晚散步"
published: 2026-12-02
description: "带相机走了一趟平时上课的小路。"
tags: [生活]
---

走到路口时，刚好碰上日落。
```

把日期换成实际写作的那天，点 **Commit changes** 提交到 `main`。部署完成后，这篇就会出现在首页和归档里，地址是 `/love/posts/evening-walk/`。修改旧文也在同一个目录，打开文件，点右上角的铅笔，改完再提交。保留文件名，原来的文章链接就还能用。[在 GitHub 编辑这篇文章](https://github.com/Echo806/love/edit/main/src/contents/posts/keeping-love.md)

我也留了一份带封面和分类的<a href="/love/uploads/post-template.md" download>文章模板</a>。模板里写了 `draft: true`，方便先在本地看效果。准备发布时改成 `false` 即可。

## 传图和附件

打开附件目录，点 **Add file → Upload files**，把图片或 PDF 拖进去并提交。下面两行用的都是仓库里现成的文件，可以直接点开核对。[附件目录](https://github.com/Echo806/love/tree/main/public/uploads) · [站台原图](/love/uploads/station.webp) · [模板文件](/love/uploads/post-template.md)

```markdown
![春天的站台](/love/uploads/station.webp)
[下载文章模板](/love/uploads/post-template.md)
```

同一张图如果要当封面，就在文章开头的两行 `---` 之间加上 `cover: /uploads/station.webp`。主题会给 `cover` 补上 `/love`。正文里的 Markdown 链接要自己写全。传 PDF 也是一样，把链接末尾换成实际文件名就行。

## 一次提交怎么变成网页

我在仓库的 **Settings → Pages** 里把 **Source** 选成了 **GitHub Actions**。每次 `main` 收到提交，`Deploy love` 会按 `pnpm-lock.yaml` 安装依赖，运行 `pnpm build`。Astro 把网页和搜索索引生成到 `dist/`，接着 `deploy` 把它们发布出去。第一次部署后，我打开首页和关于页，又单独点开了横幅图，三个地址都返回了 200。[查看发布记录](https://github.com/Echo806/love/actions/workflows/deploy.yml)

在自己电脑上，我用 Node.js 24。这个仓库已经放在 `~/love`，改之前可以先看一眼本地效果。

```bash
cd ~/love
git pull --ff-only
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

打开终端显示的本地 `/love/` 地址，改 Markdown 后页面就会跟着刷新。要连搜索一起试，可以先按 `Ctrl+C`，运行 `corepack pnpm build`，再运行 `corepack pnpm preview`。换电脑时，配好 GitHub 的 SSH 密钥，用 `git clone git@github.com:Echo806/love.git ~/love` 就能取回项目。

本地改完，我把文章和附件一起提交。

```bash
git add src/contents/posts/ public/uploads/
git commit -m "写一篇散步记录"
git push origin main
```

如果网页上还是旧内容，我会先看这次提交对应的 `Deploy love`。`build` 和 `deploy` 都变绿之后，再刷新博客。
