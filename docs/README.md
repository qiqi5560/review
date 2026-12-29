---
home: true
heroImage: /logo.svg
heroText: 期末复习资料库
tagline: Flutter 题库、数据库阅读笔记和 SpringBoot 练习题
actions:
  - text: 开始 Flutter 练习
    link: /flutter/
    type: primary
  - text: 查看数据库笔记
    link: /database/
    type: secondary
features:
  - title: 按科目整理
    details: 进入科目后按章节浏览资料，手机和电脑都可以直接打开。
  - title: 做完再核对
    details: Flutter 和 SpringBoot 题目支持选择答案，交卷后显示得分、正确答案和说明。
  - title: 资料直接下载
    details: 原始 PDF、PPTX 和 DOCX 都放在资料页中，方便保存和复习。
footer: 期末复习资料库
---

<div class="cards">
  <a class="subject-card" href="/flutter/">
    <h3>Flutter 题库</h3>
    <p>第 1 至第 9 章，覆盖 Dart 基础、Widget、导航、网络和本地存储。共整理 133 道可交卷核对的选择题。</p>
  </a>
  <a class="subject-card" href="/database/">
    <h3>数据库原理与应用</h3>
    <p>把提供的 PPT 内容整理成存储函数、流程控制、存储过程和参数方向的阅读笔记。</p>
  </a>
  <a class="subject-card" href="/springboot/">
    <h3>SpringBoot</h3>
    <p>提供原始练习题 PDF，并附上便于快速自测的基础题页面。</p>
  </a>
  <a class="subject-card" href="/data-mining/">
    <h3>数据挖掘与数据分析</h3>
    <p>88 道测验题，覆盖 KDD、NumPy、Pandas、SQLAlchemy、统计分析和数据可视化。</p>
  </a>
</div>

## 使用方式

选择科目后进入章节。Flutter 和 SpringBoot 页面可以先选择答案，最后点击“交卷并核对答案”。数据库页面按知识点阅读，并保留原始 PPT 下载入口。

资料都在网站静态文件中，部署到 Cloudflare Pages、GitHub Pages 或其他静态托管平台后，访问者打开网址即可使用。
