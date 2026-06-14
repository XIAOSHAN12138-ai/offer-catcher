import { Button, Upload, Card, Space, Tag, Typography, Alert } from 'tdesign-react';
import { UploadIcon, FileIcon, CheckCircleFilledIcon, RefreshIcon } from 'tdesign-icons-react';
import { useState } from 'react';
import type { ResumeData } from '../lib/types';
import { parseResumeText } from '../lib/parseResume';
import { readFileAsText } from '../lib/fileReader';

const { Title, Text } = Typography;

interface Props {
  onSubmit: (resume: ResumeData) => void;
  loading?: boolean;
}

const SAMPLE_RESUME = `张三
手机：13800000000 | 邮箱：zhangsan@example.com

教育背景
2021.09 - 2025.06  深圳大学  计算机科学与技术（本科）

技能
- 熟练掌握 JavaScript、TypeScript、React、Vue
- 了解 Node.js、Python、MySQL、Redis
- 熟悉 Git、Docker、Linux 基本操作
- 英语 CET-6

项目经历
- 校园二手交易平台：基于 React + Node.js 全栈开发，支持商品发布、搜索、聊天功能，累计用户 2000+
- 智能课表助手：微信小程序，使用 Taro 框架，实现课表导入与空教室查询，获校级创新大赛二等奖

实习经历
2024.06 - 2024.09  某互联网公司  前端开发实习生
- 参与内部管理后台重构，使用 React + TypeScript，提升页面加载速度 30%
- 编写单元测试，覆盖率达 85%

获奖
- 校级程序设计竞赛一等奖
- 优秀学生奖学金（连续两年）
`;

export default function ResumeInput({ onSubmit, loading }: Props) {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileParsed, setFileParsed] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState('');
  const [showPaste, setShowPaste] = useState(false);

  const hasText = text.trim().length > 20;

  const handleSubmit = () => {
    const finalText = text.trim();
    if (!finalText) return;
    onSubmit(parseResumeText(finalText));
  };

  const handleFile = async (files: any[]) => {
    const file = files[0]?.raw;
    if (!file) return;
    setFileName(file.name);
    setParseError('');
    setFileParsed(false);
    setShowPaste(false);
    setParsing(true);
    try {
      const content = await readFileAsText(file);
      if (!content || content.trim().length < 20) {
        setParseError('文件内容为空或过少，请检查文件');
        return;
      }
      setText(content);
      setFileParsed(true);
    } catch {
      setParseError('文件解析失败，请确认文件格式正确');
    } finally {
      setParsing(false);
    }
  };

  const loadSample = () => {
    setText(SAMPLE_RESUME);
    setFileName('');
    setFileParsed(true);
    setShowPaste(false);
    setParseError('');
  };

  const resetAll = () => {
    setText('');
    setFileName('');
    setFileParsed(false);
    setParsing(false);
    setParseError('');
    setShowPaste(false);
  };

  return (
    <div className="upload-page">
      <Card className="upload-card" bordered>

        {/* 上传区 */}
        {!fileParsed && !showPaste && (
          <div className="upload-zone">
            <div className="upload-icon-wrap">
              <FileIcon size="48px" style={{ color: 'var(--brand)' }} />
            </div>
            <Title level="h3" style={{ marginBottom: 8 }}>上传你的简历</Title>
            <Text theme="secondary" style={{ display: 'block', marginBottom: 24 }}>
              支持 .txt / .docx / .pdf 格式，数据仅在浏览器本地处理
            </Text>
            <Upload
              accept=".txt,.docx,.doc,.pdf"
              theme="file"
              multiple={false}
              autoUpload={false}
              onChange={handleFile}
              placeholder={parsing ? '正在解析文件...' : '选择简历文件'}
            />
            <div className="upload-actions">
              <div className="divider-text"><span>或者</span></div>
              <Space>
                <Button variant="outline" onClick={() => setShowPaste(true)}>粘贴简历文本</Button>
                <Button variant="outline" onClick={loadSample}>体验示例简历</Button>
              </Space>
            </div>
          </div>
        )}

        {/* 解析中 */}
        {parsing && (
          <div className="upload-zone">
            <Alert theme="info" message={`正在解析 ${fileName} ...`} />
          </div>
        )}

        {/* 解析失败 */}
        {!parsing && parseError && (
          <div className="upload-zone">
            <Alert theme="error" message={parseError} />
            <Button variant="outline" onClick={resetAll} style={{ marginTop: 12 }}>重新选择</Button>
          </div>
        )}

        {/* 解析成功 */}
        {fileParsed && !parsing && !parseError && (
          <div className="upload-zone">
            <Alert
              theme="success"
              message={<span><CheckCircleFilledIcon style={{ marginRight: 6 }} />文件「{fileName}」解析成功！共识别 {text.length} 字</span>}
              style={{ marginBottom: 16, width: '100%', maxWidth: 480 }}
            />
            <div className="file-preview-card">
              <div className="file-preview-header">
                <FileIcon size="20px" />
                <Text strong>{fileName}</Text>
                <Tag theme="success" size="small">已解析</Tag>
              </div>
              <div className="file-preview-body">{text.substring(0, 300)}...</div>
            </div>
            <Space style={{ marginTop: 20 }}>
              <Button theme="primary" size="large" icon={<UploadIcon />} loading={loading} onClick={handleSubmit}>开始智能匹配</Button>
              <Button variant="outline" icon={<RefreshIcon />} onClick={resetAll}>重新选择</Button>
            </Space>
          </div>
        )}

        {/* 粘贴文本模式 */}
        {showPaste && !fileParsed && (
          <div className="paste-zone">
            <Title level="h4" className="paste-title" style={{ marginBottom: 8 }}>粘贴简历文本</Title>
            <Text theme="secondary" className="paste-hint" style={{ display: 'block', marginBottom: 16 }}>
              请将简历全文粘贴到下方，包含姓名、学历、技能、项目经历等信息
            </Text>
            <textarea
              className="paste-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="在此粘贴简历全文..."
            />
            <div className="paste-actions">
              <Button theme="primary" size="large" icon={<UploadIcon />} disabled={!hasText} loading={loading} onClick={handleSubmit}>开始智能匹配</Button>
              <Button variant="outline" onClick={loadSample}>加载示例简历</Button>
              <Button variant="text" onClick={resetAll}>返回</Button>
              {hasText && <Tag theme="success" variant="light">已识别 {text.length} 字</Tag>}
            </div>
          </div>
        )}

      </Card>
    </div>
  );
}
