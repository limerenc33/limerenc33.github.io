/**
 * ============================================================
 * 个人主页核心数据配置文件 (SITE_DATA)
 * 依据个人简历构建；所有内容均集中于此，修改后推送即可更新线上页面。
 * ============================================================
 */
window.SITE_DATA = {
  profile: {
    name: "王志鹏",
    enName: "Zhipeng Wang",
    monogram: "ZW",
    status: "滴滴 AIoT · 多模态算法 (In-Cabin Vision)",
    subtitle: "多模态大模型算法工程师 · 视觉基础模型与异常检测研究者",
    bio: "现就职于滴滴 AIoT 多模态算法团队（In-Cabin Vision），西安交通大学软件工程硕士（推免）、重庆大学计算机科学与技术学士。长期深耕多模态大模型在舱内视觉与安全感知中的全链路研发与线上落地，同时专注视觉-语言模型工业异常检测研究，以第一作者在 NeurIPS 2026、ICMR 2025 及 Measurement Science and Technology 发表多篇学术论文。",
    stats: [
      { value: "NeurIPS 2026", label: "CCF-A 第一作者" },
      { value: "3 篇一作", label: "CCF-A / CCF-B / JCR Q1" },
      { value: "3.64× 吞吐", label: "多模态大模型线上替换" },
      { value: "985 本硕", label: "西交硕士(推免) · 重大本科" }
    ],
    highlights: [
      {
        label: "工业界落地",
        title: "多模态大模型与端云协同感知",
        description: "主导舱内 DMS 疲劳复核、风险判责大模型与领域视觉基础模型（JourViT）研发，打通数据闭环、分类化加速与线上服务替换。"
      },
      {
        label: "学术研究",
        title: "视觉-语言模型与工业异常检测",
        description: "提出空间-频域双流架构 SF-DST 与抗秩坍缩适配方法 A-LoRA，解决 VLM 细微高频纹理盲视与 one-class 适配难题。"
      },
      {
        label: "工程方法论",
        title: "数据审计、探针诊断与可解释融合",
        description: "坚持以逐层隐状态探针、训推一致性审计与高质量语料治理定位模型真实瓶颈，兼顾指标上限与推理效率。"
      }
    ]
  },

  projects: [
    {
      id: "dms-fatigue-review",
      title: "舱内 DMS 疲劳驾驶多模态大模型复核系统",
      category: "多模态大模型",
      org: "滴滴 AIoT · 已替换线上服务",
      summary:
        "针对车载 DMS 上报疑似疲劳事件误报高的问题，在云端引入微调后的 Qwen3-Omni 对事件前 30 秒舱内视频进行 3×10s 多窗行为识别，结合可解释规则融合判定疲劳等级并驱动线上干预。",
      metrics: [
        "吞吐提升 3.64×",
        "P95 时延 -70.6%",
        "随机误报 1.45%→0.73%",
        "12类宏F1 75.08%"
      ],
      tags: ["Qwen3-Omni", "JEV 分类化输出", "4FPS 多图编码", "数据闭环"],
      details: [
        {
          heading: "任务拆解与输入设计",
          text: "将「是否疲劳」拆解为片段级 12 类可见行为多标签识别（闭眼、缓慢/频繁眨眼、哈欠、低头、打电话等），通过多窗多类证据规则融合输出可解释、可调的疲劳判定；针对眼睑细节在视觉编码中易丢失的问题，设计 10 秒 / 4FPS / 40 帧显式多图与时间标记、司机侧裁剪不缩图方案，并审计修复 system prompt 未生效、图片压缩、长序列截断等训推不一致问题。"
        },
        {
          heading: "分类化输出（JEV）与数据闭环",
          text: "将 LLM 词表输出层替换为共享分类头，13 个决策槽位一次前向输出全部概率，配合 sqrt 截断类别加权，彻底解决生成式 JSON 推理慢、无概率校准、类别边界坍塌问题（频繁眨眼由零召回变为可召回）；搭建「Teacher 大模型重标 → 规则与一致性检查 → 分层人审 → 版本冻结 → 线上人审回流」数据闭环。"
        },
        {
          heading: "线上落地与核心收益",
          text: "12 类宏 F1 达 75.08%（生成式对照 68.80%），视频级 F1 由 55.88% 提升至 58.29%；随机订单误报率从 1.45% 降至 0.73%；线上盲标中上报事件的中重度疲劳确认率达 82.71%（原 XGBoost 方案 78.22%）；服务吞吐提升 3.64 倍、P95 时延下降 70.6%，已正式替换线上服务。"
        }
      ]
    },
    {
      id: "jourvit-pretraining",
      title: "舱内视觉基础模型生成式预训练（JourViT）",
      category: "视觉预训练",
      org: "滴滴 AIoT · 领域视觉编码器",
      summary:
        "面向 DMS、无人车舱内与网约车车内状态感知，采用 OpenVision 2 生成式 caption 预训练范式继续训练 Qwen3-Omni 视觉塔，并通过线性探针与 LLM 逐层隐状态探针定位对齐瓶颈。",
      metrics: [
        "82万 caption / 51万图",
        "无人车 F1 66.43→85.67",
        "DMS 六任务探针 95.8",
        "最难任务 70.9→90.6"
      ],
      tags: ["OpenVision 2", "Qwen3-Omni ViT", "Hidden-State Probing", "知识蒸馏"],
      details: [
        {
          heading: "大规模舱内语料构建与一致性审计",
          text: "整合 5 个数据源构建 82 万条 caption / 51 万张图的舱内预训练语料（涵盖 DMS 整图、人脸与驾驶员裁图），以两段课程（256 token → 原生分辨率）持续训练视觉塔；系统审计 caption 与人工标签一致性，发现改写正例中 12%–31% 存在否认目标、DMS 裁图漏写打电话/抽烟等问题，针对性修正语料后重训带来显著增益。"
        },
        {
          heading: "线性探针评测全面领先原生视觉塔",
          text: "在同口径线性探针评估下，无人车舱内二分类宏 F1 达 79.38（原生塔 66.43），语料修正后进一步由 81.35 跃升至 85.67；DMS 六任务探针平均分达 95.8（原生塔 90.4），其中最难子任务从 70.9 提升至 90.6。"
        },
        {
          heading: "LLM 逐层隐状态探针诊断与对齐蒸馏",
          text: "通过 LLM 逐层隐状态探针定位系统瓶颈：证实视觉塔的表征优势一路保留至 LLM 末层，而零样本问答未提升的根因在于 LLM 将隐状态转化为答案的对齐环节；据此转向对齐阶段知识蒸馏，推动 DMS 裁图六任务宏 F1 从 63.40 提升至 72.07。"
        }
      ]
    },
    {
      id: "risk-adjudication-llm",
      title: "舱内多模态智能风险判责大模型",
      category: "多模态大模型",
      org: "滴滴 AIoT · 线上试运行",
      summary:
        "面向网约车舱内安全风险判责，基于 Qwen3-Omni 构建支持长音频（>5min）、文本及多模态输入的判责大模型，引入 GRPO 强化学习提升复杂因果推理与结构化决策能力。",
      metrics: [
        "音频判责 F1 7.86%→57.9%",
        "订单聚合 F1 87%",
        "指令跟随 +50%",
        "2.2万音频数据集"
      ],
      tags: ["Qwen3-Omni", "GRPO 强化学习", "长音频理解", "对抗训练"],
      details: [
        {
          heading: "长音频判责语料构建与规则嵌入",
          text: "面向网约车真实安全风险场景构建 2.2 万条音频判责数据集：通过变体改写缓解类别样本不均衡，引入对抗训练样本修复典型推理错误，并将核心业务判责规则结构化嵌入系统提示词，输出标准化结果供下游决策系统调用。"
        },
        {
          heading: "GRPO 多奖励强化学习后训练",
          text: "在 SFT 基础上引入 GRPO（Group Relative Policy Optimization），融合多个任务奖励函数与通用策略奖励，弥补纯监督微调在复杂语境下的泛化短板，显著增强模型的因果推理与规则遵循能力。"
        },
        {
          heading: "业务验证与线上试运行",
          text: "模型指令跟随能力提升约 50%，音频判责 F1 从 7.86% 大幅提升至 57.9%，订单聚合二分类 F1 达到 87%，现已投入网约车业务线上试运行。"
        }
      ]
    },
    {
      id: "sf-dst-neurips2026",
      title: "基于视觉-语言大模型的工业异常检测（SF-DST）",
      category: "学术研究",
      org: "NeurIPS 2026 · CCF-A 第一作者",
      summary:
        "针对 VLM 语义偏置导致细微高频缺陷「纹理盲视」以及 one-class 适配时的 LoRA 秩坍缩问题，基于 InternVL3-8B 提出空间-频域双流统一框架 SF-DST，兼顾工业异常检测与语言问答。",
      metrics: [
        "MVTec 98.3 / 97.5",
        "VisA 93.7 / 98.4",
        "有效秩提升 3×",
        "NeurIPS 2026 一作"
      ],
      tags: ["InternVL3-8B", "DCT 频域双流", "ACMM 调制", "A-LoRA"],
      details: [
        {
          heading: "空间-频域双流 Transformer 与非对称跨模态调制（ACMM）",
          text: "并行引入与 patch 对齐的 DCT 频域分支，并提出非对称跨模态调制机制（ACMM）：以空间语义作为上下文门控、经零初始化门控选择性注入频谱残差，在不破坏预训练语义空间的前提下精准补足高频纹理细节，纹理类 I-AUROC 提升 3.79。"
        },
        {
          heading: "A-LoRA：破解 One-Class 适配的秩坍缩难题",
          text: "针对仅使用正常样本进行单类适配时普通 LoRA 极易发生秩坍缩、导致强 VLM 骨干性能退化的问题，提出 A-LoRA：对低秩适配子空间施加正交正则并结合超球面目标，将权重更新有效秩提升至普通 LoRA 的 3 倍，在同骨干同目标下超越 DoRA 等 5 种主流 PEFT 方法。"
        },
        {
          heading: "基准测试与多模态缺陷问答表现",
          text: "在 MVTec-AD 与 VisA 上 I-AUROC / P-AUROC 分别达到 98.3 / 97.5 与 93.7 / 98.4（VisA 图像级 AUROC 在同协议方法中最优），同时支持在 MMAD 基准上回答缺陷类型、位置、成因等细粒度问题。成果已发表于 NeurIPS 2026（第一作者）。"
        }
      ]
    }
  ],

  timeline: [
    {
      period: "2026.07 — 至今",
      role: "算法工程师",
      org: "滴滴 · AIoT - 多模态算法（In-Cabin Vision）",
      description:
        "负责舱内视觉与多模态大模型核心算法研发及线上落地，推进 DMS 疲劳复核系统替换线上服务、舱内视觉基础模型 JourViT 预训练与知识蒸馏、以及多模态安全风险判责大模型上线试运行。"
    },
    {
      period: "2025.05 — 2026.06",
      role: "算法实习生",
      org: "滴滴 · AIoT - 多模态算法（In-Cabin Vision）",
      description:
        "深度参与舱内多模态大模型数据闭环建设、视觉编码器持续预训练、分类化推理加速及 GRPO 后训练探索，表现优异并顺利转正。"
    },
    {
      period: "2023.09 — 2026.06",
      role: "软件工程 · 硕士（推免）",
      org: "西安交通大学（Xi'an Jiaotong University）",
      description:
        "聚焦视觉-语言大模型、扩散模型与工业视觉异常检测研究，以第一作者发表 NeurIPS 2026、ICMR 2025 与 Measurement Science and Technology 论文；获一等学业奖学金与一等新生奖学金。"
    },
    {
      period: "2019.09 — 2023.06",
      role: "计算机科学与技术 · 学士",
      org: "重庆大学（Chongqing University）",
      description:
        "系统修读计算机科学与软件核心课程，获评重庆大学优秀毕业生、优秀学生，并在华为云人工智能大赛中获奖，最终保送（推免）至西安交通大学。"
    }
  ],

  skills: [
    {
      group: "多模态大模型",
      items: ["Qwen3-Omni", "InternVL3", "多图 / 视频理解", "长音频理解 (>5min)", "多模态问答 (MMAD)"]
    },
    {
      group: "训练与后训练",
      items: ["生成式视觉预训练 (OpenVision 2)", "SFT 微调", "GRPO 强化学习", "知识蒸馏", "LoRA / A-LoRA (PEFT)"]
    },
    {
      group: "诊断与工程落地",
      items: ["分类化输出头 (JEV)", "高吞吐 / 低时延优化", "线性 & 逐层隐状态探针", "训推一致性审计", "Teacher-Student 数据闭环"]
    },
    {
      group: "视觉研究与基础",
      items: ["工业异常检测 (IAD)", "条件扩散模型 (Diffusion)", "DCT 频域双流建模", "多模态特征融合", "CET-6 (576)"]
    }
  ],

  publications: [
    {
      id: "pub-sf-dst",
      year: "2026",
      venue: "NeurIPS 2026",
      badge: "CCF-A · 第一作者",
      title: "SF-DST: Adapting Vision-Language Models for Anomaly Detection via Asymmetric Modulation and A-LoRA",
      summary:
        "提出空间-频域双流架构 SF-DST（ACMM 非对称跨模态调制 + A-LoRA 正交低秩适配），破解 VLM 细微缺陷纹理盲视与 one-class 适配秩坍缩问题，MVTec-AD / VisA 取得领先表现并支持 MMAD 缺陷问答。",
      metrics: ["CCF-A", "第一作者", "MVTec 98.3 / 97.5", "VisA 93.7 / 98.4"],
      details: [
        {
          heading: "研究动机",
          text: "现有视觉-语言大模型在工业异常检测中普遍存在两类瓶颈：一是预训练带来的高层语义偏置导致细微高频缺陷「纹理盲视」，二是仅用正常样本进行单类（one-class）适配时朴素 LoRA 容易出现秩坍缩，甚至使强 VLM 骨干性能下降。"
        },
        {
          heading: "核心方法",
          text: "基于 InternVL3-8B 构建空间-频域双流 Transformer：通过 patch 对齐的 DCT 频域分支与零初始化非对称跨模态调制（ACMM）选择性注入高频频谱残差；同时提出 A-LoRA，在低秩适配子空间引入正交正则与超球面目标，将权重更新有效秩提升至普通 LoRA 的 3 倍。"
        },
        {
          heading: "实验结论",
          text: "在 MVTec-AD 与 VisA 上 I-AUROC / P-AUROC 分别达到 98.3/97.5 与 93.7/98.4，其中 VisA 图像级 AUROC 在同协议方法中最优，同骨干同目标下超越 DoRA 等 5 种 PEFT 方法，并可在 MMAD 上准确回答缺陷类型、位置与成因。"
        }
      ]
    },
    {
      id: "pub-con2diff",
      year: "2025",
      venue: "ICMR 2025",
      badge: "CCF-B · 第一作者",
      title: "Con2Diff: Controllable Condition Diffusion Model for Unsupervised Anomaly Detection",
      summary:
        "面向无监督工业异常检测提出可控条件扩散模型 Con2Diff，提升异常区域重建保真度与像素级缺陷定位能力。",
      metrics: ["CCF-B", "第一作者", "Diffusion", "Unsupervised AD"],
      details: [
        {
          heading: "发表信息",
          text: "发表于 ACM International Conference on Multimedia Retrieval (ICMR 2025，CCF-B 类国际学术会议)，第一作者。"
        },
        {
          heading: "研究内容",
          text: "聚焦无监督异常检测场景，探索可控条件扩散建模在正常外观分布学习与异常重建中的应用，有效缓解扩散模型重建过拟合或语义漂移问题，提升复杂工业场景下的异常检出与定位精度。"
        }
      ]
    },
    {
      id: "pub-fi2net",
      year: "JCR Q1",
      venue: "Measurement Science and Technology",
      badge: "JCR Q1 · 第一作者",
      title: "FI2Net: A Two-Stage Network with Information Fusion and Integration Mechanisms for Defect Detection",
      summary:
        "提出融合信息融合与集成机制的两阶段工业缺陷检测网络 FI2Net，兼顾多尺度特征表达与细粒度表面缺陷检测精度。",
      metrics: ["JCR Q1", "第一作者", "Defect Detection", "Two-Stage Network"],
      details: [
        {
          heading: "发表信息",
          text: "发表于工业检测与测量领域国际期刊 Measurement Science and Technology (JCR Q1)，第一作者。"
        },
        {
          heading: "研究内容",
          text: "针对工业表面缺陷尺度变化大、背景干扰强等挑战，设计包含信息融合与集成机制的两阶段检测网络 FI2Net，增强浅层细粒度纹理与深层语义特征的协同表达，实现高精度缺陷识别与定位。"
        }
      ]
    }
  ],

  honors: [
    {
      category: "奖学金",
      title: "西安交通大学一等学业奖学金、一等新生奖学金"
    },
    {
      category: "校级荣誉",
      title: "重庆大学优秀毕业生、优秀学生、优秀共青团员、优秀团干部"
    },
    {
      category: "学科竞赛",
      title: "智联重庆-渝见未来华为云人工智能大赛 · 三等奖"
    },
    {
      category: "语言能力",
      title: "大学英语六级 CET-6：576 分"
    }
  ],

  contact: {
    title: "保持联系",
    description:
      "欢迎交流多模态大模型、视觉基础模型预训练、工业异常检测及算法工程落地等话题，随时通过邮件与我联系。",
    links: [
      {
        label: "发送邮件",
        value: "1814699983@qq.com",
        href: "mailto:1814699983@qq.com",
        type: "link"
      },
      {
        label: "复制邮箱地址",
        value: "1814699983@qq.com",
        copyText: "1814699983@qq.com",
        type: "copy"
      },
      {
        label: "分享个人主页",
        value: "limerenc33.github.io",
        copyText: "https://limerenc33.github.io/",
        type: "copy"
      }
      // 出于公网隐私保护，默认未公开手机号；如需展示可取消注释：
      // {
      //   label: "Phone",
      //   value: "(+86) 186-5312-6605",
      //   copyText: "18653126605",
      //   type: "copy"
      // }
    ]
  },

  footer: {
    note: "Zhipeng Wang · Personal Homepage"
  }
};
