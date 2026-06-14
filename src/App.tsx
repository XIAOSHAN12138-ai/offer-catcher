import { useState, useCallback } from 'react';
import { Button, Typography, Space, Loading } from 'tdesign-react';
import { RefreshIcon, ChevronLeftIcon, ChevronRightIcon } from 'tdesign-icons-react';
import type { ResumeData, MatchResult } from './lib/types';
import { matchAllJobs } from './lib/scoring';
import { JOBS } from './data/jobs';
import ResumeInput from './components/ResumeInput';
import ResumeSummary from './components/ResumeSummary';
import RadarCard from './components/RadarCard';
import JobCard from './components/JobCard';
import ChecklistCard from './components/ChecklistCard';
import 'tdesign-react/es/style/index.css';
import './App.css';

const { Title, Text, Paragraph } = Typography;
type Step = 'input' | 'loading' | 'result';

function App() {
  const [step, setStep] = useState<Step>('input');
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [radarKey, setRadarKey] = useState(0);

  const handleSubmit = useCallback((r: ResumeData) => {
    setResume(r);
    setStep('loading');
    setTimeout(() => {
      try {
        const matched = matchAllJobs(JOBS, r);
        setResults(matched);
        setActiveIdx(0);
        setRadarKey(0);
        setStep('result');
      } catch (err) {
        console.error('match error:', err);
        setStep('input');
      }
    }, 1200);
  }, []);

  const handleReset = () => {
    setStep('input');
    setResume(null);
    setResults([]);
    setActiveIdx(0);
  };

  const switchTab = (idx: number) => {
    setActiveIdx(idx);
    setRadarKey((k) => k + 1);
  };
  const prev = () => switchTab(Math.max(0, activeIdx - 1));
  const next = () => switchTab(Math.min(results.length - 1, activeIdx + 1));
  const current = results[activeIdx];

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🎯</span>
            <span className="logo-text">Offer 捕手</span>
          </div>
          <Text className="header-sub">简历投递前的智能体检台</Text>
        </div>
      </header>
      <main className={step === 'result' ? 'main main-full' : 'main'}>
        {step === 'input' && (<>
          <section className="hero-small">
            <Title level="h2" className="hero-small-title">
              投递之前，先让 AI 帮你<span className="highlight">体检简历</span>
            </Title>
            <Paragraph className="hero-small-desc">
              上传简历 → 匹配目标岗位 → 获得评分诊断与优化建议
            </Paragraph>
          </section>
          <ResumeInput onSubmit={handleSubmit} />
        </>)}
        {step === 'loading' && (
          <div className="loading-wrap">
            <Loading size="large" text={"正在分析简历与岗位匹配度…"} />
          </div>
        )}
        {step === 'result' && resume && current && (
          <div className="result-view">
            <div className="result-topbar">
              <div className="result-topbar-left">
                <span className="result-summary-icon">🎯</span>
                <div>
                  <Text strong style={{ fontSize: 14 }}>匹配完成</Text>
                  <Text theme="secondary" style={{ display: 'block', fontSize: 11 }}>
                    {resume.name} · {resume.education || '学历未识别'}
                  </Text>
                </div>
              </div>
              <Space size={16}>
                <div className="result-stat">
                  <span className="result-stat-num">{results.length}</span>
                  <span className="result-stat-label">匹配岗位</span>
                </div>
                <div className="result-stat">
                  <span className="result-stat-num result-stat-best">{results[0].totalScore}</span>
                  <span className="result-stat-label">最高分</span>
                </div>
                <Button size="small" variant="outline" icon={<RefreshIcon />} onClick={handleReset}>重新测评</Button>
              </Space>
            </div>
            <div className="job-tabs-bar">
              <button className="tab-arrow" onClick={prev} disabled={activeIdx === 0}><ChevronLeftIcon /></button>
              <div className="job-tabs-scroll">
                {results.map((r, idx) => (
                  <button key={r.job.id}
                    className={'job-tab' + (idx === activeIdx ? ' job-tab-active' : '')}
                    onClick={() => switchTab(idx)}>
                    <span className="job-tab-rank">#{idx + 1}</span>
                    <span className="job-tab-title">{r.job.title.replace(/^[^-]+-/, '')}</span>
                    <span className="job-tab-score">{r.totalScore}分</span>
                  </button>
                ))}
              </div>
              <button className="tab-arrow" onClick={next} disabled={activeIdx === results.length - 1}><ChevronRightIcon /></button>
            </div>
            <div className="result-body">
              <aside className="result-left">
                <ResumeSummary resume={resume} />
                <div key={radarKey} className="radar-animate">
                  <RadarCard dimensions={current.dimensions} />
                </div>
              </aside>
              <section className="result-center">
                <div className="result-center-scroll">
                  <JobCard result={current} />
                </div>
              </section>
              <aside className="result-right">
                <ChecklistCard result={current} />
              </aside>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default App;
