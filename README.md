# 王志鹏 · 个人主页 (limerenc33.github.io)

基于个人简历构建的极简现代风格个人主页，纯静态 HTML + CSS + JS 零构建方案，托管于 GitHub Pages。

🌐 访问地址：https://limerenc33.github.io/

## 目录结构

```text
.
├── index.html      # 页面语义结构
├── css/style.css   # 极简排版、明暗主题与响应式样式
├── js/data.js      # 个人简介、项目经历、教育/工作时间线、论文与联系方式配置
├── js/main.js      # 交互逻辑（明暗主题切换、项目筛选、项目/论文详情弹窗、一键复制）
└── .nojekyll       # 直接托管静态资源
```

## 后续更新方式

只需编辑 `js/data.js` 中的对应字段，提交并推送至 `main` 分支即可自动更新线上页面：

```bash
git add .
git commit -m "Update profile content"
git push
```
