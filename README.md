# limerenc33.github.io

极简现代风格个人主页，纯静态 HTML + CSS + JS 实现，直接通过 GitHub Pages 部署。

🌐 访问地址：https://limerenc33.github.io/

## 目录结构

```text
.
├── index.html      # 页面结构与语义化标记
├── css/style.css   # 极简排版、明暗主题与响应式样式
├── js/data.js      # 个人资料、项目、技能、经历、文章与联系方式配置
├── js/main.js      # 交互逻辑（主题切换、分类筛选、文章阅读弹窗等）
└── .nojekyll       # 禁用 Jekyll 构建，直接托管静态文件
```

## 如何修改个人内容

绝大多数修改只需编辑 `js/data.js`：

- `profile`：姓名、简介、头像链接、个人亮点卡片
- `projects`：精选项目列表（支持分类筛选、在线体验与源码链接）
- `skills`：技能栈分组
- `timeline`：学习与工作经历时间线
- `articles`：文章与随笔列表（点击即可在站内阅读弹窗打开）
- `contact`：邮箱、社交账号与一键复制项

修改完成后，推送到 `main` 分支即可自动更新线上页面：

```bash
git add .
git commit -m "Update homepage content"
git push
```
