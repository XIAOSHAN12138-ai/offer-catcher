import { Card, Progress, Tag, Typography, Space } from 'tdesign-react';
import type { DimensionScore } from '../lib/types';

const { Text } = Typography;

interface Props {
  dimensions: DimensionScore[];
}

const COLORS: Record<string, string> = {
  '岗位相关性': '#0052d9',
  '技能覆盖': '#00a870',
  '项目匹配': '#e37318',
  '经历丰富度': '#8b5cf6',
  '学历匹配': '#d4380d',
};

function level(score: number): string {
  if (score >= 80) return '优秀';
  if (score >= 60) return '良好';
  if (score >= 40) return '一般';
  return '待提升';
}

export default function RadarCard({ dimensions }: Props) {
  const avg = Math.round(dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length);

  return (
    <Card bordered className="radar-card">
      <div className="radar-title">
        <Text strong style={{ fontSize: 14 }}>五维能力雷达</Text>
        <Tag theme={avg >= 60 ? 'success' : 'warning'} size="small">综合 {avg} 分</Tag>
      </div>
      <div className="radar-list">
        {dimensions.map((d) => (
          <div key={d.name} className="radar-row">
            <div className="radar-row-head">
              <Text style={{ fontSize: 12, fontWeight: 600 }}>{d.name}</Text>
              <span className="radar-score">{d.score}</span>
            </div>
            <Progress
              percentage={d.score}
              color={COLORS[d.name] || '#0052d9'}
              trackColor="#f0f0f0"
              strokeWidth={8}
              style={{ marginTop: 2 }}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
