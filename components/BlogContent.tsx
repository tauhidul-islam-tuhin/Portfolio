import React from 'react';

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith('**')) {
      parts.push(<strong key={key} className="text-white font-bold">{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*')) {
      parts.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={key} className="px-1.5 py-0.5 rounded bg-white/10 text-blue-300 font-mono text-[0.9em]">{token.slice(1, -1)}</code>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const external = link[2].startsWith('http');
        parts.push(
          <a key={key} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-blue-400 underline decoration-blue-400/40 underline-offset-4 hover:text-blue-300">
            {link[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    last = m.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function BlogContent({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (line === '---') { blocks.push(<hr key={key++} className="border-white/10 my-10" />); i++; continue; }
    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text);
      if (level === 2) blocks.push(<h2 key={key++} id={id} className="text-2xl md:text-3xl font-extrabold text-white mt-12 mb-4 tracking-tight scroll-mt-28">{renderInline(text, `h${key}`)}</h2>);
      else if (level === 3) blocks.push(<h3 key={key++} id={id} className="text-xl font-bold text-white mt-8 mb-3 scroll-mt-28">{renderInline(text, `h${key}`)}</h3>);
      else blocks.push(<h4 key={key++} id={id} className="text-lg font-bold text-white mt-6 mb-2 scroll-mt-28">{renderInline(text, `h${key}`)}</h4>);
      i++; continue;
    }
    if (line.startsWith('> ')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) { quote.push(lines[i].trim().slice(2)); i++; }
      blocks.push(<blockquote key={key++} className="border-l-4 border-blue-500 bg-blue-500/5 rounded-r-2xl px-6 py-4 my-6 text-slate-200 italic">{renderInline(quote.join(' '), `q${key}`)}</blockquote>);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^[-*]\s+/, '')); i++; }
      blocks.push(
        <ul key={key++} className="space-y-2.5 my-5">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-slate-300 leading-relaxed">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span>{renderInline(item, `li${key}-${idx}`)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+\.\s+/, '')); i++; }
      blocks.push(
        <ol key={key++} className="space-y-2.5 my-5">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-slate-300 leading-relaxed">
              <span className="shrink-0 font-mono text-sm font-bold text-blue-400 mt-0.5">{idx + 1}.</span>
              <span>{renderInline(item, `ol${key}-${idx}`)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }
    const para: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|[-*]\s|\d+\.\s|> )/.test(lines[i].trim()) && lines[i].trim() !== '---') {
      para.push(lines[i].trim()); i++;
    }
    blocks.push(<p key={key++} className="text-slate-300 leading-[1.85] my-5 text-[1.05rem]">{renderInline(para.join(' '), `p${key}`)}</p>);
  }
  return <div>{blocks}</div>;
}
