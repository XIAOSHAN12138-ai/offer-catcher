import { Card, Typography, Tag } from 'tdesign-react';
import type { ResumeData } from '../lib/types';

const { Text } = Typography;

interface Props {
  resume: ResumeData;
}

export default function ResumeSummary({ resume }: Props) {
  return (
    <Card bordered className="summary-card">
      <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 8 }}>📋 简历摘要</Text>
      <div className="summary-row">
        <Text style={{ fontSize: 12 }}><b>姓名：</b>{resume.name || '未识别'}</Text>
      </div>
      <div className="summary-row">
        <Text style={{ fontSize: 12 }}><b>学历：</b>{resume.education || '未识别'}</Text>
      </div>
      <div className="summary-row">
        <Text style={{ fontSize: 12 }}><b>技能：</b></Text>
        <div className="compact-tags" style={{ marginTop: 2 }}>
          {resume.skills.length === 0 ? <Text theme="secondary" style={{ fontSize: 11 }}>未识别</Text> :
            resume.skills.map((s) => <Tag key={s} size="small" variant="light">{s}</Tag>)}
        </div>
      </div>
      {resume.projects.length > 0 && (
        <div className="summary-row">
          <Text style={{ fontSize: 12 }}><b>项目：</b></Text>
          <ul className="compact-list" style={{ marginTop: 2 }}>
            {resume.projects.map((p, i) => <li key={i}>{p.name}</li>)}
          </ul>
        </div>
      )}
    </Card>
  );
}
