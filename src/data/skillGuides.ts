import type { SkillGuide } from '../lib/types';

/**
 * 缺失技能 → 学习路径映射
 * key 统一小写
 */
export const SKILL_GUIDES: Record<string, SkillGuide> = {
  // ---- 语言 ----
  javascript: {
    skill: 'JavaScript',
    why: '前端/全栈岗位的核心语言，几乎必考',
    steps: [
      '第 1 周：掌握 ES6+ 语法（let/const、箭头函数、解构、Promise、async/await）',
      '第 2 周：理解原型链、闭包、事件循环（Event Loop）、this 绑定',
      '第 3 周：DOM 操作与事件机制，动手写一个 TodoList',
      '第 4 周：模块化（ESM/CJS）、错误处理、性能优化基础',
    ],
    resources: ['MDN Web Docs', 'JavaScript.info', '《你不知道的 JavaScript》'],
    estHours: 40,
  },
  typescript: {
    skill: 'TypeScript',
    why: '大厂前端项目标配，提升代码可维护性',
    steps: [
      '第 1 天：安装 TypeScript，理解基础类型（string/number/boolean/array/tuple）',
      '第 2-3 天：接口（interface）、类型别名（type）、联合类型、类型守卫',
      '第 4-5 天：泛型（Generics）与工具类型（Partial/Pick/Omit/Record）',
      '第 2 周：在现有 JS 项目中逐步迁移为 TS，实战类型推导',
    ],
    resources: ['TypeScript 官方手册', 'Type Challenges (GitHub)', 'Matt Pocock 教程'],
    estHours: 20,
  },
  react: {
    skill: 'React',
    why: '国内大厂前端主流框架，微信小程序底层也基于类 React 思想',
    steps: [
      '第 1 周：JSX 语法、组件化思维、Props 和 State',
      '第 2 周：Hooks（useState/useEffect/useRef/useCallback/useMemo）',
      '第 3 周：路由（React Router）、状态管理（Context/Zustand）',
      '第 4 周：性能优化（React.memo、虚拟列表、代码分割）+ 做一个完整项目',
    ],
    resources: ['React 官方文档 (react.dev)', 'React 小书', 'B站：技术胖 React 教程'],
    estHours: 50,
  },
  vue: {
    skill: 'Vue',
    why: '国内使用广泛的前端框架，中小型项目首选',
    steps: [
      '第 1 周：模板语法、指令、组件化、Props/Emit',
      '第 2 周：Composition API（ref/reactive/computed/watch）',
      '第 3 周：Vue Router + Pinia 状态管理',
      '第 4 周：做完整项目 + 性能优化 + 了解 Vue3 源码核心思想',
    ],
    resources: ['Vue 官方文档', 'Vue Mastery', '《Vue.js 设计与实现》'],
    estHours: 40,
  },
  // ---- 后端 ----
  python: {
    skill: 'Python',
    why: 'AI/数据/后端通用语言，上手快、生态强',
    steps: [
      '第 1 周：基础语法、数据类型、函数、模块、文件操作',
      '第 2 周：面向对象、装饰器、生成器、异常处理',
      '第 3 周：常用库（requests、pandas、os、json）、虚拟环境',
      '第 4 周：Flask/FastAPI 搭建一个简单 API 服务',
    ],
    resources: ['Python 官方教程', '廖雪峰 Python 教程', 'Real Python'],
    estHours: 35,
  },
  java: {
    skill: 'Java',
    why: '大厂后端主力语言，分布式/微服务生态成熟',
    steps: [
      '第 1 周：基础语法、面向对象（封装/继承/多态）、集合框架',
      '第 2 周：异常处理、IO/NIO、多线程与并发（synchronized/ReentrantLock）',
      '第 3 周：JVM 内存模型、GC 算法、类加载机制',
      '第 4 周：Spring Boot 搭建 RESTful API + MyBatis 数据库操作',
    ],
    resources: ['《Java 核心技术》', '尚硅谷 Java 教程', 'LeetCode 刷题'],
    estHours: 60,
  },
  go: {
    skill: 'Go',
    why: '腾讯/字节等大厂基础设施方向首选语言',
    steps: [
      '第 1 周：基础语法、类型系统、函数、结构体与接口',
      '第 2 周：goroutine、channel、select、sync 包',
      '第 3 周：标准库（net/http、encoding/json、os）、错误处理',
      '第 4 周：用 Gin/Echo 框架搭建 Web 服务 + 连接数据库',
    ],
    resources: ['Go 官方 Tour', '《Go 程序设计语言》', 'Go by Example'],
    estHours: 35,
  },
  'c++': {
    skill: 'C++',
    why: '游戏引擎/系统编程/算法岗必备',
    steps: [
      '第 1 周：基础语法、指针与引用、内存管理（new/delete、RAII）',
      '第 2 周：面向对象进阶（虚函数、模板、STL 容器与算法）',
      '第 3 周：现代 C++（智能指针、Lambda、移动语义、auto）',
      '第 4 周：多线程（std::thread、mutex）、实战小项目',
    ],
    resources: ['《C++ Primer》', 'CppReference', '侯捷 C++ 系列课程'],
    estHours: 60,
  },
  // ---- 数据 ----
  sql: {
    skill: 'SQL',
    why: '数据分析/后端/BI 岗位必考，面试高频手写题',
    steps: [
      '第 1 天：SELECT、WHERE、ORDER BY、LIMIT 基础查询',
      '第 2-3 天：JOIN（INNER/LEFT/RIGHT）、子查询、GROUP BY + HAVING',
      '第 4-5 天：窗口函数（ROW_NUMBER/RANK/LAG/LEAD）、CTE',
      '第 2 周：索引原理、执行计划（EXPLAIN）、慢查询优化',
    ],
    resources: ['SQLBolt (在线练习)', 'LeetCode SQL 题库', '《SQL 必知必会》'],
    estHours: 15,
  },
  // ---- AI ----
  pytorch: {
    skill: 'PyTorch',
    why: 'AI/CV/NLP 岗位主流深度学习框架',
    steps: [
      '第 1 周：Tensor 基本操作、自动求导（Autograd）、GPU 加速',
      '第 2 周：nn.Module、数据加载（Dataset/DataLoader）、训练循环',
      '第 3 周：经典模型复现（ResNet/BERT）、迁移学习',
      '第 4 周：自定义数据集 + 模型训练 + 评估 + 部署基础（TorchScript/ONNX）',
    ],
    resources: ['PyTorch 官方教程', 'Dive into Deep Learning (D2L)', '李宏毅深度学习课'],
    estHours: 50,
  },
  nlp: {
    skill: 'NLP（自然语言处理）',
    why: '大模型/搜索/推荐/AI 产品方向的核心能力',
    steps: [
      '第 1 周：文本预处理（分词、TF-IDF、Word2Vec）',
      '第 2 周：RNN/LSTM/GRU 原理与实现',
      '第 3 周：Transformer 架构（Self-Attention、Multi-Head、Position Encoding）',
      '第 4 周：BERT/GPT 核心思想 + Hugging Face 实战',
    ],
    resources: ['Stanford CS224N', 'Hugging Face NLP Course', '《自然语言处理入门》'],
    estHours: 50,
  },
  cv: {
    skill: '计算机视觉（CV）',
    why: '短视频/直播/自动驾驶/AIGC 方向的核心技术',
    steps: [
      '第 1 周：图像基础（OpenCV）、卷积神经网络（CNN）原理',
      '第 2 周：经典模型（ResNet/VGG/Inception）+ 迁移学习',
      '第 3 周：目标检测（YOLO/RCNN）、语义分割（U-Net）',
      '第 4 周：生成模型（GAN/Diffusion）、多模态基础',
    ],
    resources: ['Stanford CS231N', 'OpenCV 官方教程', 'B站：CV 入门系列'],
    estHours: 50,
  },
  // ---- 产品/商业 ----
  '产品经理': {
    skill: '产品经理思维',
    why: '产品经理岗核心能力，需要系统化方法论',
    steps: [
      '第 1 周：学习用户研究方法（用户访谈、问卷、用户画像）',
      '第 2 周：需求分析与优先级排序（RICE/KANO 模型）',
      '第 3 周：PRD 文档撰写、原型设计（Figma/Axure）',
      '第 4 周：数据驱动迭代（A/B Test、北极星指标）、做完整产品方案',
    ],
    resources: ['《人人都是产品经理》', '《俞军产品方法论》', '人人都是产品经理网站'],
    estHours: 30,
  },
  '数据分析': {
    skill: '数据分析能力',
    why: '数据驱动决策是互联网公司核心方法论',
    steps: [
      '第 1 周：Excel/Google Sheets 高级功能（数据透视表、VLOOKUP）',
      '第 2 周：SQL 进阶（窗口函数、复杂查询优化）',
      '第 3 周：Python 数据分析（Pandas + Matplotlib）',
      '第 4 周：BI 工具（Tableau/FineBI）+ 搭建数据看板实战',
    ],
    resources: ['Kaggle Learn', '《利用 Python 进行数据分析》', 'Tableau Public'],
    estHours: 35,
  },
  // ---- 工具 ----
  docker: {
    skill: 'Docker',
    why: '微服务/DevOps 基础设施标配',
    steps: [
      '第 1 天：理解容器 vs 虚拟机，安装 Docker Desktop',
      '第 2-3 天：Dockerfile 编写、镜像构建、docker-compose',
      '第 4-5 天：容器网络、数据卷、日志管理',
      '第 2 周：实战将自己的项目容器化并部署',
    ],
    resources: ['Docker 官方文档', '《Docker 技术入门与实战》', 'Katacoda 互动教程'],
    estHours: 15,
  },
  git: {
    skill: 'Git',
    why: '所有开发岗必备的版本控制工具',
    steps: [
      '第 1 天：init、add、commit、status、log 基础操作',
      '第 2 天：branch、merge、rebase、冲突解决',
      '第 3 天：remote、push、pull、PR/MR 工作流',
      '第 4 天：stash、cherry-pick、reset、reflog 进阶',
    ],
    resources: ['Git 官方教程', 'Learn Git Branching (在线互动)', '《Pro Git》'],
    estHours: 8,
  },
  linux: {
    skill: 'Linux',
    why: '后端/运维/算法岗的必备技能',
    steps: [
      '第 1 天：文件系统、目录结构、常用命令（ls/cd/cp/mv/rm）',
      '第 2 天：文本处理（grep/sed/awk）、管道、重定向',
      '第 3 天：权限管理、用户管理、进程管理（ps/top/kill）',
      '第 4 天：Shell 脚本编写、crontab 定时任务',
    ],
    resources: ['《鸟哥的 Linux 私房菜》', 'Linux Journey (在线)', 'OverTheWire Bandit'],
    estHours: 15,
  },
};

/**
 * 构建小写 key → guide 的索引（只建一次）
 */
const SKILL_GUIDE_INDEX: Record<string, SkillGuide> = {};
for (const [key, guide] of Object.entries(SKILL_GUIDES)) {
  SKILL_GUIDE_INDEX[key.toLowerCase()] = guide;
}

/**
 * 根据缺失关键词查找学习指南（大小写不敏感 + 模糊匹配）
 */
export function findSkillGuides(missingKeywords: string[]): SkillGuide[] {
  const guides: SkillGuide[] = [];
  const seen = new Set<string>();

  for (const kw of missingKeywords) {
    const lower = kw.toLowerCase();

    // 精确匹配（大小写不敏感）
    if (SKILL_GUIDE_INDEX[lower] && !seen.has(lower)) {
      guides.push(SKILL_GUIDE_INDEX[lower]);
      seen.add(lower);
      continue;
    }

    // 模糊匹配：关键词包含 guide key，或 guide key 包含关键词
    for (const [key, guide] of Object.entries(SKILL_GUIDE_INDEX)) {
      if (!seen.has(key) && (lower.includes(key) || key.includes(lower))) {
        guides.push(guide);
        seen.add(key);
        break;
      }
    }
  }

  return guides.slice(0, 4);
}
