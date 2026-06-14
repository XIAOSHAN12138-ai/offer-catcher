import type { ResumeData } from './types';

/**
 * 从纯文本简历中提取结构化信息（纯前端、零依赖）
 */
export function parseResumeText(raw: string): ResumeData {
  const text = raw.replace(/\r\n?/g, '\n');
  const lines = text.split('\n').map((l) => l.trim());

  return {
    rawText: text,
    name: extractName(lines),
    education: extractEducation(text),
    skills: extractSkills(text),
    projects: extractProjects(text),
    experience: extractExperience(text),
    awards: extractAwards(text),
  };
}

function extractName(lines: string[]): string {
  // 取第一行非空、短文本作为姓名
  for (const l of lines) {
    if (l && l.length <= 12 && !/[，,。.;；:：]/.test(l) && !/http/.test(l)) {
      return l;
    }
  }
  return '候选人';
}

function extractEducation(text: string): string {
  const m = text.match(/(本科|硕士|博士|研究生|学士|大专|高中)[^\n]{0,40}/);
  return m ? m[0] : '';
}

const SKILL_DICT = [
  'javascript','typescript','react','vue','angular','next.js','node.js','html','css',
  'python','java','go','golang','c++','c#','rust','php','ruby','swift','kotlin',
  'sql','mysql','postgresql','mongodb','redis','elasticsearch',
  'docker','kubernetes','k8s','linux','git','ci/cd','jenkins',
  'pytorch','tensorflow','keras','opencv','nlp','cv','llm','aigc','machine learning','deep learning',
  'figma','sketch','photoshop','illustrator','ui','ux',
  'excel','tableau','power bi','finebi','pandas','numpy','spark','hadoop',
  '小程序','h5','微信小程序','uniapp','taro',
  '产品经理','用户研究','需求分析','数据分析','项目管理',
];

function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();
  const found: string[] = [];
  for (const s of SKILL_DICT) {
    if (lower.includes(s.toLowerCase())) {
      found.push(s);
    }
  }
  return [...new Set(found)];
}

function extractProjects(text: string): { name: string; desc: string }[] {
  const projects: { name: string; desc: string }[] = [];
  const re = /[•\-·*]\s*(.{2,30})(?:[：:]\s*|——\s*| - )(.{10,120})/g;
  let m;
  while ((m = re.exec(text))) {
    projects.push({ name: m[1].trim(), desc: m[2].trim() });
  }
  return projects.slice(0, 6);
}

function extractExperience(text: string): string[] {
  const exps: string[] = [];
  const re = /(\d{4}[\.\-\/年]\d{1,2}[\.\-\/月]?\s*[-–~至到]\s*(?:\d{4}[\.\-\/年]\d{1,2}[\.\-\/月]?|至今|现在)[^\n]{0,60})/g;
  let m;
  while ((m = re.exec(text))) {
    exps.push(m[1].trim());
  }
  return exps;
}

function extractAwards(text: string): string[] {
  const awards: string[] = [];
  const kw = ['奖','竞赛','奖学金','优秀','荣誉','challenge','hackathon','contest','award'];
  const lines = text.split('\n');
  for (const l of lines) {
    if (kw.some((k) => l.toLowerCase().includes(k)) && l.length <= 80) {
      awards.push(l.trim());
    }
  }
  return awards.slice(0, 5);
}
