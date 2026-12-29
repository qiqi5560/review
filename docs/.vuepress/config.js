import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  lang: 'zh-CN',
  title: '期末复习资料库',
  description: 'Flutter、数据库原理与 SpringBoot 复习资料',
  bundler: viteBundler({ viteOptions: { build: { cssMinify: false } } }),
  theme: defaultTheme({
    logo: '/logo.svg',
    repo: '',
    sidebar: false,
    navbar: [
      { text: '首页', link: '/' },
      { text: 'Flutter 题库', link: '/flutter/' },
      { text: '数据库笔记', link: '/database/' },
      { text: 'SpringBoot 资料', link: '/springboot/' },
      { text: '数据挖掘', link: '/data-mining/' }
    ],

  })
})
