import { useState } from 'react';
import { Card, Tag, Typography } from 'tdesign-react';
import { CheckCircleFilledIcon, CloseCircleFilledIcon, ChatIcon, BookIcon, SearchIcon } from 'tdesign-icons-react';
import type { MatchResult } from '../lib/types';
import { findSkillGuides } from '../data/skillGuides';

const { Title, Text, Paragraph } = Typography;

interface Props {
  result: MatchResult;
}

function scoreColor(s: number): string {
  if (s >= 80) return '#00a870';
  if (s >= 60) return '#0052d9';
  if (s >= 40) return '#e37318';
  return '#d4380d';
}

export default function JobCard({ result }: Props) {
  const { job, totalScore, matchedKeywords, missingKeywords, suggestions } = result;
  const [showQuestions, setShowQuestions] = useState(false);
  const [showGuides, setShowGuides] = useState(false);
  const skillGuides = findSkillGuides(missingKeywords);

  return (
    <Card bordered className="job-card">
      {/* 头部 */}
      <div className="job-card-header">
        <div>
          <Title level="h4" style={{ marginBottom: 2 }}>{job.title}</Title>
          <Text theme="secondary" style={{ fontSize: 12 }}>{job.company} · {job.department} · {job.location}</Text>
        </div>
        <div className="score-badge" style={{ borderColor: scoreColor(totalScore) }}>
          <Text className="score-num" style={{ color: scoreColor(totalScore) }}>{totalScore}</Text>
          <Text theme="secondary" style={{ fontSize: 10 }}>匹配分</Text>
        </div>
      </div>

      {/* 标签 */}
      <div className="compact-tags">
        {job.tags.map((t) => <Tag key={t} size="small" variant="light">{t}</Tag>)}
      </div>

      <Paragraph theme="secondary" style={{ marginTop: 4, fontSize: 12, lineHeight: 1.6 }}>{job.description}</Paragraph>

      {/* 匹配关键词 */}
      <div className="compact-section">
        <Text strong style={{ fontSize: 12 }}><CheckCircleFilledIcon style={{ color: '#00a870', marginRight: 4 }} />匹配关键词</Text>
        <div className="compact-tags">
          {matchedKeywords.length === 0 ? <Text theme="secondary" style={{ fontSize: 12 }}>暂无</Text> :
            matchedKeywords.slice(0, 10).map((k) => <Tag key={k} theme="success" size="small">{k}</Tag>)}
        </div>
      </div>

      {/* 缺失关键词 */}
      <div className="compact-section">
        <Text strong style={{ fontSize: 12 }}><CloseCircleFilledIcon style={{ color: '#d4380d', marginRight: 4 }} />建议补充</Text>
        <div className="compact-tags">
          {missingKeywords.length === 0 ? <Text theme="secondary" style={{ fontSize: 12 }}>已覆盖</Text> :
            missingKeywords.slice(0, 8).map((k) => <Tag key={k} theme="warning" size="small">{k}</Tag>)}
        </div>
      </div>

      {/* 优化建议 */}
      <div className="compact-section">
        <Text strong style={{ fontSize: 12 }}>📋 优化建议</Text>
        <ul className="compact-list">
          {suggestions.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>

      {/* 面试问题 */}
      <div className="expand-header" onClick={() => setShowQuestions(!showQuestions)}>
        <ChatIcon style={{ color: '#0052d9', marginRight: 4 }} />
        <Text strong style={{ fontSize: 12, cursor: 'pointer' }}>面试问题（{job.interviewQuestions.length} 题）</Text>
        <span className="expand-arrow">{showQuestions ? '▲' : '▼'}</span>
      </div>
      {showQuestions && (
        <ol className="compact-list">
          {job.interviewQuestions.map((q, i) => <li key={i}>{q}</li>)}
        </ol>
      )}

      {/* 学习路径 */}
      {skillGuides.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <div className="expand-header" onClick={() => setShowGuides(!showGuides)}>
            <BookIcon style={{ color: '#8b5cf6', marginRight: 4 }} />
            <Text strong style={{ fontSize: 12, cursor: 'pointer' }}>缺失技能学习路径（{skillGuides.length}）</Text>
            <span className="expand-arrow">{showGuides ? '▲' : '▼'}</span>
          </div>
          {showGuides && (
            <div style={{ marginTop: 6 }}>
              {skillGuides.map((g) => <SkillGuideItem key={g.skill} guide={g} />)}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function SkillGuideItem({ guide }: { guide: any }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="skill-guide-item">
      <div className="skill-guide-header" onClick={() => setOpen(!open)}>
        <Tag theme="primary" size="small">{guide.skill}</Tag>
        <Text theme="secondary" style={{ fontSize: 11, flex: 1, marginLeft: 6 }}>{guide.why}</Text>
        <Tag size="small" variant="light">约{guide.estHours}h</Tag>
        <span className="expand-arrow">{open ? '▲' : '▼'}</span>
      </div>
      {open && (
        <div className="skill-guide-body">
          <Text strong style={{ fontSize: 11, display: 'block', marginBottom: 2 }}>学习步骤：</Text>
          <ol className="compact-list">{guide.steps.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
          <Text strong style={{ fontSize: 11, display: 'block', marginBottom: 2 }}>推荐资源：</Text>
          <ul className="compact-list resource-list">
            {guide.resources.map((r: string, i: number) => (
              <li key={i} className="resource-item">
                <span>{r}</span>
                <a
                  className="resource-search-btn"
                  href={`https://www.google.com/search?q=${encodeURIComponent(r + ' ' + guide.skill + ' 教程')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <SearchIcon size="12px" /> 搜索
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
