# love

Echo806 的个人博客，发布在 <https://echo806.github.io/love/>。文章放在 `src/contents/posts/`，附件放在 `public/uploads/`。

本地用 Node.js 24。在仓库根目录运行 `corepack pnpm install --frozen-lockfile` 和 `corepack pnpm dev`，打开终端显示的 `/love/` 地址预览。项目锁定了 pnpm 9.15.4。提交到 `main` 后，GitHub Actions 会构建并发布。

[第一篇文章](https://echo806.github.io/love/posts/keeping-love/)有发文、修改、上传附件和部署的实际例子，也可以直接[编辑文章源文件](src/contents/posts/keeping-love.md)。

页面沿用了[旧约酒馆的实现](https://github.com/shuowpro/blog/tree/f2b13ff61928c4e03c3da8bb97aac822235d4f3b)和 [Yukina 主题](https://github.com/WhitePaper233/yukina)。主题代码保留原 MIT 许可，见 [LICENSE](LICENSE)。
