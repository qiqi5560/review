# 本地运行和部署

项目已经按 VuePress 2 写好，所有网站代码和静态资料都在当前文件夹。

## 本地预览

```bash
npm install
npm run docs:dev
```

浏览器打开终端提示的本地地址即可。

## 生成部署文件

```bash
npm run docs:build
```

生成目录是 `docs/.vuepress/dist`。把这个目录部署到 Cloudflare Pages、GitHub Pages 或其他静态托管平台即可。

## Cloudflare Pages 设置

构建命令填写 `npm run docs:build`，输出目录填写 `docs/.vuepress/dist`。如果平台要求 Node 版本，可以设置为 18 或更高版本。

新增资料时，把文件放入 `docs/.vuepress/public/materials`，再在对应 Markdown 页面补一个下载链接。题目数据在 `docs/.vuepress/public/questions.json`。
## 手机端访问

网站使用响应式布局。手机打开 Cloudflare Pages 提供的网址后，题目会按单列显示，选项和按钮保持较大的点击区域。部署时使用 `docs/.vuepress/dist` 作为输出目录，不需要服务器或数据库。
