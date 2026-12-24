// Writes a one-page sample PDF, so the download button gives a real file.
const SWAP = { '’': "'", '−': '-', '₂': '2', '⁶': '6', 'Ω': 'ohm' };
const clean = (text) => text.replace(/[^\x20-\x7e\xa0-\xff]/g, (c) => SWAP[c] ?? '?').replace(/[\\()]/g, '\\$&');
const wrap = (text, width) => text.split(' ').reduce((lines, word) => {
  const last = lines[lines.length - 1];
  if (last && `${last} ${word}`.length <= width) lines[lines.length - 1] = `${last} ${word}`; else lines.push(word);
  return lines;
}, []);

/** blocks: ['h' | 'h2' | 'p', text] */
export function makePdf(blocks) {
  const style = { h: ['F2', 26, 38], h2: ['F2', 15, 0], p: ['F1', 12, 84] };
  let y = 780;
  const text = blocks.flatMap(([kind, content]) => {
    const [font, size, width] = style[kind];
    if (kind === 'h2') y -= 14;
    return wrap(content, width || 60).map((line) => {
      const row = `BT /${font} ${size} Tf 56 ${y} Td (${clean(line)}) Tj ET`;
      y -= size * 1.6;
      return row;
    });
  }).join('\n');
  const font = (name) => `<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>',
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`, font('Helvetica'), font('Helvetica-Bold'),
  ];
  let file = '%PDF-1.4\n';
  const offsets = objects.map((body, i) => { const at = file.length; file += `${i + 1} 0 obj\n${body}\nendobj\n`; return at; });
  const xref = file.length;
  file += `xref\n0 7\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([Uint8Array.from(file, (c) => c.charCodeAt(0))], { type: 'application/pdf' });
}
