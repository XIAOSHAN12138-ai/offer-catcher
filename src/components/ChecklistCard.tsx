import { useState, useMemo } from 'react';
import { Card, Checkbox, Button, Typography, MessagePlugin, Tag } from 'tdesign-react';
import { FileIcon } from 'tdesign-icons-react';
import type { MatchResult } from '../lib/types';

const { Text } = Typography;

interface Props {
  result: MatchResult;
}

export default function ChecklistCard({ result }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const { job, suggestions, missingKeywords, totalScore } = result;

  const allItems = useMemo(() => {
    const items: { key: string; text: string; type: 'suggestion' | 'keyword' }[] = [];
    suggestions.forEach((s, i) => items.push({ key: `s-${i}`, text: s, type: 'suggestion' }));
    missingKeywords.slice(0, 8).forEach((k, i) => items.push({ key: `k-${i}`, text: k, type: 'keyword' }));
    return items;
  }, [result]);

  const toggle = (key: string) => setChecked((p) => ({ ...p, [key]: !p[key] }));
  const doneCount = allItems.filter((it) => checked[it.key]).length;
  const totalCount = allItems.length;

  const exportChecklist = () => {
    let md = `# Offer捕手 · 简历优化清单\n\n`;
    md += `目标岗位：${job.title}\n`;
    md += `匹配分数：${totalScore} 分\n`;
    md += `生成时间：${new Date().toLocaleString()}\n\n`;
    md += `## 优化建议\n\n`;
    suggestions.forEach((s, i) => { md += `- [${checked[`s-${i}`] ? 'x' : ' '}] ${s}\n`; });
    md += `\n## 待补充关键词\n\n`;
    missingKeywords.slice(0, 8).forEach((k, i) => { md += `- [${checked[`k-${i}`] ? 'x' : ' '}] ${k}\n`; });
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `Offer捕手-${job.title}-优化清单.md`; a.click();
    URL.revokeObjectURL(url);
    MessagePlugin.success('清单已导出');
  };

  return (
    <Card bordered className="checklist-card">
      <div className="checklist-header">
        <Text strong style={{ fontSize: 14 }}>📝 行动清单</Text>
        <Button size="small" variant="outline" icon={<FileIcon />} onClick={exportChecklist}>导出</Button>
      </div>

      <div className="checklist-job-info">
        <Tag theme="primary" size="small">{job.title.replace(/^[^-]+-/, '')}</Tag>
        <Text theme="secondary" style={{ fontSize: 11 }}>{totalScore} 分</Text>
      </div>

      {/* 进度条 */}
      <div className="checklist-progress">
        <div className="checklist-progress-bar">
          <div className="checklist-progress-fill" style={{ width: totalCount > 0 ? `${Math.round((doneCount / totalCount) * 100)}%` : '0%' }} />
        </div>
        <Text theme="secondary" style={{ fontSize: 11 }}>{doneCount} / {totalCount}</Text>
      </div>

      {/* 建议 */}
      {suggestions.length > 0 && (
        <>
          <Text strong style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>优化建议</Text>
          {suggestions.map((s, i) => (
            <div key={`s-${i}`} className="checklist-item">
              <Checkbox checked={!!checked[`s-${i}`]} onChange={() => toggle(`s-${i}`)}>
                <Text style={{ fontSize: 12 }}>{s}</Text>
              </Checkbox>
            </div>
          ))}
        </>
      )}

      {/* 关键词 */}
      {missingKeywords.length > 0 && (
        <>
          <Text strong style={{ fontSize: 12, display: 'block', marginTop: 8, marginBottom: 4 }}>待补充关键词</Text>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {missingKeywords.slice(0, 8).map((k, i) => (
              <div key={`k-${i}`} className="checklist-kw-item">
                <Checkbox checked={!!checked[`k-${i}`]} onChange={() => toggle(`k-${i}`)}>
                  <Text style={{ fontSize: 12 }}>{k}</Text>
                </Checkbox>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}
