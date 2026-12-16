/**
 * ============================================================
 * 个人主页核心数据配置文件 (SITE_DATA)
 * 只需修改这里的文字、链接或数组，无需改动 HTML / CSS 即可更新整个网站。
 * ============================================================
 */
window.SITE_DATA = {
  profile: {
    name: "zp wang",
    monogram: "zw",
    avatar: "https://avatars.githubusercontent.com/u/57346508?v=4",
    githubUrl: "https://github.com/limerenc33",
    status: "Xi'an, China · Open to Connect",
    subtitle: "软件工程 · 专注简洁实用的 Web 工具与 AI 工程实践",
    bio: "毕业于西安交通大学软件工程专业。喜欢用克制的设计与清晰的代码解决真实生活和工作中的小问题——从浏览器端本地 AI 工具，到数据驱动的自动化信息系统，持续在工程美学与实用价值之间寻找平衡。",
    highlights: [
      {
        label: "当前关注",
        title: "端侧 AI 与轻量化 Web 应用",
        description: "探索无需复杂后端即可稳定运行的浏览器原生能力（WASM、端侧推理与离线体验）。"
      },
      {
        label: "工程理念",
        title: "简洁、可靠、少即是多",
        description: "偏爱清晰的边界与低维护成本的架构，让工具回归顺手、快速与专注本身。"
      },
      {
        label: "教育背景",
        title: "西安交通大学 · 软件工程",
        description: "具备扎实的计算机科学与软件工程基础，乐于沉淀开源项目与技术笔记。"
      }
    ]
  },

  projects: [
    {
      title: "WordWhiz · 小小听写官",
      category: "Web 应用",
      year: "2026",
      description:
        "面向移动端的浏览器本地英文听写工具。支持拍照或从相册导入单词表，使用浏览器端 PaddleOCR 自动识别英文单词，并结合 Kokoro 语音模型按自定义速度与间隔朗读，零后端部署、隐私友好。",
      tags: ["HTML / JS", "PaddleOCR", "WASM / TTS", "PWA"],
      demoUrl: "https://limerenc33.github.io/wordwhiz/",
      repoUrl: "https://github.com/limerenc33/wordwhiz",
      featured: true
    },
    {
      title: "Daily Stock Analysis",
      category: "AI / 工具",
      year: "2026",
      description:
        "LLM 驱动的多市场股票智能分析系统。整合多源行情与实时资讯，生成结构化决策看板并支持零成本定时运行与消息推送，探索大语言模型在量化信息整理中的应用。",
      tags: ["Python", "LLM", "GitHub Actions", "Automation"],
      demoUrl: "",
      repoUrl: "https://github.com/limerenc33/daily_stock_analysis",
      featured: true
    },
    {
      title: "CQUCS 课程资料归档",
      category: "开源资料",
      year: "2026",
      description:
        "重庆大学计算机科学本科阶段相关课程资料与笔记整理，按学期归档，便于系统复习计算机核心课程，也希望能为后来学习相关课程的同学提供参考。",
      tags: ["Computer Science", "Study Notes", "Open Knowledge"],
      demoUrl: "",
      repoUrl: "https://github.com/limerenc33/CQUCS",
      featured: false
    },
    {
      title: "limerenc33.github.io",
      category: "Web 应用",
      year: "2026",
      description:
        "即你正在浏览的个人主页。采用纯静态零构建架构、数据与视图解耦设计，内置明暗主题切换、分类筛选与轻量文章阅读器，直接托管于 GitHub Pages。",
      tags: ["HTML5", "Modern CSS", "Vanilla JS", "GitHub Pages"],
      demoUrl: "https://limerenc33.github.io/",
      repoUrl: "https://github.com/limerenc33/limerenc33.github.io",
      featured: false
    }
  ],

  skills: [
    {
      group: "编程语言",
      items: ["Python", "TypeScript", "JavaScript", "C / C++", "Java", "SQL"]
    },
    {
      group: "前端与 Web",
      items: ["HTML5 / CSS3", "Responsive Design", "PWA", "WebAssembly", "Vite"]
    },
    {
      group: "AI 与数据应用",
      items: ["LLM Application", "Prompt Engineering", "Browser-side OCR", "TTS / Audio", "Automation"]
    },
    {
      group: "工程与工具",
      items: ["Git & GitHub", "GitHub Actions", "Linux", "Docker", "REST API"]
    }
  ],

  timeline: [
    {
      period: "2026 — 至今",
      role: "个人项目与 AI 工具探索",
      org: "Independent Builder",
      description:
        "持续利用业余时间打造小而美的实用软件工具，重点实践端侧模型推理、LLM 工作流编排以及极简高效的 Web 交互体验。"
    },
    {
      period: "研究生 / 专业方向",
      role: "软件工程专业",
      org: "西安交通大学 (Xi'an Jiaotong University)",
      description:
        "系统深造软件工程理论与工程实践，围绕复杂软件系统设计、算法与人工智能应用展开学习与研究。"
    },
    {
      period: "本科阶段",
      role: "计算机科学相关课程学习与沉淀",
      org: "重庆大学 (Chongqing University)",
      description:
        "打下数据结构、操作系统、计算机网络等核心基础，并在 GitHub 上持续整理公开课程资料（CQUCS）。"
    }
  ],

  articles: [
    {
      id: "browser-ocr-tts-wordwhiz",
      date: "2026-09",
      readTime: "4 分钟阅读",
      tag: "工程实践",
      title: "把 OCR 和语音朗读搬进浏览器：WordWhiz 的零后端架构实践",
      summary:
        "为什么选择纯静态托管 + 端侧推理来做英文听写工具？分享移动端拍照适配、模型资源分发与交互减法的心得。",
      content: [
        "做 WordWhiz（小小听写官）的初衷很简单：日常给孩子或自己听写英文单词时，往往要先拍照、再手动输入，过程琐碎。但如果引入后端服务器，不仅有部署和费用成本，还涉及图片上传的隐私与网络延迟。",
        "最终我选择了「纯前端 + GitHub Pages 静态托管」的路线：通过浏览器本地运行 PaddleOCR 完成单词表识别，再用端侧语音模型按自定义节奏和间隔朗读。整个站点不需要任何后端 API，甚至连第三方 CDN 依赖也尽量剥离。",
        "在移动端落地过程中，有三个细节格外关键：一是把「拍照」和「相册选择」拆成独立入口，避免部分手机浏览器强制拉起相机而无法选图；二是合理设计模型加载状态与进度提示，降低首次等待焦虑；三是把核心听写界面做到极致克制，让注意力完全留在单词和声音上。",
        "这也让我再次确认：现代浏览器的能力边界远比想象中宽广。很多日常小工具完全可以脱离重型服务端，轻装上阵。"
      ]
    },
    {
      id: "minimalist-static-homepage",
      date: "2026-12",
      readTime: "3 分钟阅读",
      tag: "设计思考",
      title: "为什么我的个人主页选择了零构建的纯静态方案",
      summary:
        "面对层出不穷的前端框架，回归原生 HTML/CSS/JS 反而带来了最长的生命力与最低的维护摩擦。",
      content: [
        "个人主页最常见的结局，不是「写得不够炫酷」，而是半年后想改一行简介时，发现本地 Node 版本升级、依赖报错、构建脚本跑不通，于是干脆放弃更新。",
        "因此这个主页刻意选择了零构建的纯静态架构：语义化 HTML 负责骨架，CSS 变量负责完整的明暗主题与排版比例，所有文案、项目、经历和文章集中在一个 data.js 文件里。",
        "这意味着五年后无论换了哪台电脑，只要打开浏览器或 GitHub 网页编辑器改几行文本，提交推送即可在几十秒内完成全球生效的更新。",
        "好的个人主页应该像一本干净的纸质作品集：把视觉噪音降到最低，让排版、留白与内容本身说话。"
      ]
    },
    {
      id: "practical-ai-tools",
      date: "2026-08",
      readTime: "3 分钟阅读",
      tag: "AI 随笔",
      title: "从 Demo 到日常可用：构建实用型 AI 工具的三条原则",
      summary:
        "大语言模型降低了原型的门槛，但真正决定一个工具能否被每天使用的，往往是稳定性、可控性与成本。",
      content: [
        "这两年尝试过不少结合 LLM 的小工具，从信息汇总到自动化决策看板。最大的感受是：做出一个惊艳的 Demo 只需要一个晚上，但要让它在真实场景里稳定跑上一个月，功夫全在模型之外。",
        "第一条原则是「结构化输出优先」。比起大段自由发挥的文本，清晰一致的摘要卡片、关键指标与明确的风险提示，更容易融入日常工作流。",
        "第二条原则是「自动化与低维护成本」。借助 GitHub Actions 等定时能力，把数据拉取、分析与推送串成闭环，不需要每天手动触发，工具才会真正长在你的生活里。",
        "第三条原则是「保留人的确认环节」。把重复枯燥的整理交给模型，把最终判断和微调留给自己，才是最舒服的人机协作边界。"
      ]
    }
  ],

  contact: {
    title: "保持联系",
    description:
      "欢迎交流软件工程、Web 轻应用、AI 工具或任何有趣的技术想法，随时通过以下方式找到我。",
    links: [
      {
        label: "GitHub",
        value: "@limerenc33",
        href: "https://github.com/limerenc33",
        type: "link"
      },
      {
        label: "开源仓库",
        value: "Repositories",
        href: "https://github.com/limerenc33?tab=repositories",
        type: "link"
      },
      {
        label: "分享主页",
        value: "复制本站链接",
        copyText: "https://limerenc33.github.io/",
        type: "copy"
      }
      // 如需展示个人邮箱，取消下方注释并替换为你的邮箱地址：
      // {
      //   label: "Email",
      //   value: "you@example.com",
      //   href: "mailto:you@example.com",
      //   type: "link"
      // }
    ]
  },

  footer: {
    note: "Built with clean HTML, CSS & JS · Hosted on GitHub Pages"
  }
};
