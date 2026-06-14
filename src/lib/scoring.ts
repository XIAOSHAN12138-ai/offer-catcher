import type { Job, ResumeData, MatchResult, DimensionScore } from './types';

/* ========== 关键词权重表（key 全小写） ========== */
const WEIGHTED_KEYWORDS: Record<string, number> = {
  javascript: 3, typescript: 3, react: 3, vue: 3, angular: 2, 'next.js': 2, 'node.js': 3,
  html: 2, css: 2, '小程序': 3, h5: 2, uniapp: 2, taro: 2,
  python: 3, java: 3, go: 3, golang: 3, 'c++': 3, 'c#': 2, rust: 2, php: 1,
  sql: 3, mysql: 2, postgresql: 2, mongodb: 2, redis: 2, elasticsearch: 2,
  pandas: 2, numpy: 2, spark: 2, hadoop: 1,
  pytorch: 3, tensorflow: 3, keras: 2, opencv: 2, nlp: 3, cv: 3, llm: 3, aigc: 3,
  'machine learning': 3, 'deep learning': 3,
  docker: 2, kubernetes: 2, k8s: 2, linux: 2, git: 2, 'ci/cd': 2, jenkins: 1,
  figma: 2, sketch: 1, photoshop: 1, illustrator: 1, ui: 2, ux: 2,
  excel: 2, tableau: 2, 'power bi': 2, finebi: 1,
  '产品经理': 3, '用户研究': 2, '需求分析': 2, '数据分析': 3, '项目管理': 2,
  '战略': 2, '商业分析': 2, '咨询': 1, '投资': 1,
  '测试': 2, '自动化': 2, '质量保障': 2,
  '分布式': 3, '微服务': 2, '中间件': 2, '容器': 2,
};

/** 只保留有权重的词，过滤掉通用 JD 用语 */
function filterMeaningful(kws: string[]): string[] {
  return kws.filter((k) => WEIGHTED_KEYWORDS[k] !== undefined);
}

/* ========== 文本预处理 ========== */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9+#./\- ]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function extractJobKeywords(job: Job): string[] {
  const bag = [job.title, job.description, ...job.requirements, ...job.tags, ...job.highlights].join(' ');
  const all = tokenize(bag);
  // 只保留权重表中的关键词，避免 JD 通用词污染
  return [...new Set(filterMeaningful(all))];
}

function extractResumeKeywords(resume: ResumeData): string[] {
  const bag = [
    resume.rawText,
    resume.education,
    ...resume.skills,
    ...resume.experience,
    ...resume.awards,
    ...resume.projects.map((p) => `${p.name} ${p.desc}`),
  ].join(' ');
  return [...new Set(tokenize(bag))];
}

/* ========== 5维评分 ========== */

function scoreRelevance(
  jobKws: string[],
  resumeKws: string[],
): { score: number; matched: string[]; missing: string[] } {
  const resumeSet = new Set(resumeKws);
  const matched: string[] = [];
  const missing: string[] = [];
  let hit = 0;
  let total = 0;

  for (const kw of jobKws) {
    const w = WEIGHTED_KEYWORDS[kw] ?? 1;
    total += w;
    if (resumeSet.has(kw)) {
      hit += w;
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  missing.sort((a, b) => (WEIGHTED_KEYWORDS[b] ?? 1) - (WEIGHTED_KEYWORDS[a] ?? 1));

  return {
    score: total > 0 ? Math.round((hit / total) * 100) : 50,
    matched,
    missing,
  };
}

function scoreSkills(resumeSkills: string[], job: Job): number {
  const jobSkillBag = [...job.tags, ...job.requirements].join(' ').toLowerCase();
  if (resumeSkills.length === 0) return 30;
  let hit = 0;
  for (const s of resumeSkills) {
    if (jobSkillBag.includes(s.toLowerCase())) hit++;
  }
  return Math.min(100, Math.round((hit / Math.max(resumeSkills.length, 1)) * 100));
}

function scoreProjects(projects: ResumeData['projects'], jobKws: string[]): number {
  if (projects.length === 0) return 30;
  const kwSet = new Set(jobKws);
  let totalHits = 0;
  for (const p of projects) {
    const words = tokenize(`${p.name} ${p.desc}`);
    for (const w of words) {
      if (kwSet.has(w)) totalHits++;
    }
  }
  const norm = Math.min(projects.length * 4, 20);
  return Math.min(100, Math.round((totalHits / Math.max(norm, 1)) * 100));
}

function scoreExperience(experience: string[]): number {
  if (experience.length >= 3) return 90;
  if (experience.length === 2) return 75;
  if (experience.length === 1) return 55;
  return 30;
}

function scoreEducation(education: string): number {
  if (/博士/.test(education)) return 95;
  if (/硕士|研究生/.test(education)) return 85;
  if (/本科|学士/.test(education)) return 70;
  if (/大专/.test(education)) return 50;
  return 55;
}

/* ========== 建议生成 ========== */
function generateSuggestions(
  job: Job,
  resume: ResumeData,
  missing: string[],
  dims: DimensionScore[],
): string[] {
  const tips: string[] = [];

  if (missing.length > 0) {
    tips.push(`在简历中补充以下岗位高频关键词：${missing.slice(0, 5).join('、')}`);
  }

  const projDim = dims.find((d) => d.name === '项目匹配');
  if (projDim && projDim.score < 50) {
    tips.push('增加 1-2 个与岗位强相关的项目经历，用 STAR 法则描述成果');
  }

  const expDim = dims.find((d) => d.name === '经历丰富度');
  if (expDim && expDim.score < 50) {
    tips.push('补充实习/竞赛/开源经历，哪怕是短期也能体现主动性');
  }

  const eduDim = dims.find((d) => d.name === '学历匹配');
  if (eduDim && eduDim.score < 65) {
    tips.push('如学历不占优，可通过项目成果和技术博客弥补');
  }

  tips.push(`针对「${job.title}」岗位，简历开头加一段 3 句话的个人概述，突出与岗位最匹配的能力`);

  return [...new Set(tips)];
}

/* ========== 主函数 ========== */
export function matchJob(job: Job, resume: ResumeData): MatchResult {
  const jobKws = extractJobKeywords(job);
  const resumeKws = extractResumeKeywords(resume);

  const { score: relevance, matched, missing } = scoreRelevance(jobKws, resumeKws);
  const skillScore = scoreSkills(resume.skills, job);
  const projScore = scoreProjects(resume.projects, jobKws);
  const expScore = scoreExperience(resume.experience);
  const eduScore = scoreEducation(resume.education);

  const dimensions: DimensionScore[] = [
    { name: '岗位相关性', score: relevance, max: 100, tip: '简历文本与岗位JD关键词的加权匹配率' },
    { name: '技能覆盖', score: skillScore, max: 100, tip: '你的技能在岗位需求中的命中比例' },
    { name: '项目匹配', score: projScore, max: 100, tip: '项目经历与岗位关键词的关联程度' },
    { name: '经历丰富度', score: expScore, max: 100, tip: '实习/工作经历的数量' },
    { name: '学历匹配', score: eduScore, max: 100, tip: '学历层级与岗位要求的匹配' },
  ];

  const totalScore = Math.round(
    relevance * 0.35 + skillScore * 0.25 + projScore * 0.2 + expScore * 0.12 + eduScore * 0.08,
  );

  const suggestions = generateSuggestions(job, resume, missing, dimensions);

  return { job, totalScore, dimensions, matchedKeywords: matched, missingKeywords: missing, suggestions };
}

export function matchAllJobs(jobs: Job[], resume: ResumeData): MatchResult[] {
  return jobs.map((j) => matchJob(j, resume)).sort((a, b) => b.totalScore - a.totalScore);
}
