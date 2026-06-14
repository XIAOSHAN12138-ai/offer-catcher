/**
 * 文件读取工具：支持 .txt / .pdf / .docx
 */

export async function readFileAsText(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase();

  if (ext === 'pdf') {
    return readPdf(file);
  }
  if (ext === 'docx') {
    return readDocx(file);
  }
  // 默认当纯文本读取（.txt / 其他）
  return readText(file);
}

/* ---- 纯文本 ---- */
function readText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsText(file, 'utf-8');
  });
}

/* ---- PDF（pdfjs-dist） ---- */
async function readPdf(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');

  // 使用 jsdelivr CDN 的 worker（兼容性好）
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const texts: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item: any) => item.str).join(' ');
    texts.push(pageText);
  }

  return texts.join('\n');
}

/* ---- Word .docx（mammoth） ---- */
async function readDocx(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const buffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buffer });
  return result.value;
}
