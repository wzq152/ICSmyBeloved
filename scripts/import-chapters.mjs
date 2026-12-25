import fs from 'node:fs';
import path from 'node:path';

const SOURCE_DIR = 'C:/Users/lenovo/Desktop/ics发电';
const OUT_DIR = path.resolve(process.cwd(), 'src/content/chapters');

const CHAPTERS = [
  {
    file: '初见.txt',
    id: '00-prologue',
    order: 0,
    chapterLabel: '序章',
    title: '初见',
    subtitle: '黑纱、紫眸与那本厚得令人绝望的黑皮书',
    date: '2026-09-30',
    labCode: 'Prologue',
    defaultTags: ['ICS', '序章'],
    excerpt: '“像你这样，既没有 OI 经验，又对系统一无所知的小白……这里，就是你的地狱。”',
    stripFirstLine: false,
  },
  {
    file: 'datalab发出版.txt',
    id: '01-datalab',
    order: 1,
    chapterLabel: '第 01 篇',
    title: 'DataLab 篇',
    subtitle: '位运算试炼、银色怀表与第一次认输',
    date: '2026-10-06',
    labCode: 'Lab 01',
    defaultTags: ['ICS', 'DataLab'],
    excerpt: '“这一次，惩罚还只是电击。下一次——我会亲手在这里，埋下一颗炸弹。”',
    stripFirstLine: true,
  },
  {
    file: 'bomblab发出版.txt',
    id: '02-bomblab',
    order: 2,
    chapterLabel: '第 02 篇',
    title: 'BombLab 篇',
    subtitle: '“※或许可行？”与六个拆不完的 phase',
    date: '2026-10-09',
    labCode: 'Lab 02',
    defaultTags: ['ICS', 'BombLab'],
    excerpt: '“A secret makes a woman a woman.” ——女人因秘密而美丽。',
    stripFirstLine: true,
  },
  {
    file: 'attacklab发出版',
    id: '03-attacklab',
    order: 3,
    chapterLabel: '第 03 篇',
    title: 'AttackLab 篇',
    subtitle: '从代码注入到断章取义的 ROP 链',
    date: '2026-10-28',
    labCode: 'Lab 03',
    defaultTags: ['ICS', 'AttackLab'],
    excerpt: '“按课程规则，今天我是攻击方（Attacker），而你才是目标程序（Target）！”',
    stripFirstLine: true,
  },
  {
    file: 'archlab.txt',
    id: '04-archlab',
    order: 4,
    chapterLabel: '第 04 篇',
    title: 'ArchLab 篇',
    subtitle: '流水线、气泡与理教月光下的 ncopy',
    date: '2026-11-21',
    labCode: 'Lab 04',
    defaultTags: ['ICS', 'ArchLab'],
    excerpt: '“Fetch、Decode、Execute、Memory、Writeback、PC Update——流水线的原理应该很好懂的。”',
    stripFirstLine: true,
  },
  {
    file: 'cachelab.txt',
    id: '05-cachelab',
    order: 5,
    chapterLabel: '第 05 篇',
    title: 'CacheLab 篇',
    subtitle: '未名湖秋景、局部性与 64×64 的冲突',
    date: '2026-11-21',
    labCode: 'Lab 05',
    defaultTags: ['ICS', 'CacheLab'],
    excerpt: '“因为你的身体认为我的抚摸也有局部性呢——从时间上讲，从空间上说。”',
    stripFirstLine: true,
  },
  {
    file: 'shelllab.txt',
    id: '06-shelllab',
    order: 6,
    chapterLabel: '第 06 篇',
    title: 'ShellLab / TshLab 篇',
    subtitle: '信号阻塞、竞争冒险与 sigsuspend 的窒息节奏',
    date: '2026-11-25',
    labCode: 'Lab 06',
    defaultTags: ['ICS', 'ShellLab'],
    excerpt: '“你现在的状态，不过是被我暂时发了个 SIGTSTP，乖乖 Stopped 在后台列表里罢了。”',
    stripFirstLine: true,
  },
  {
    file: 'malloclab.txt',
    id: '07-malloclab',
    order: 7,
    chapterLabel: '第 07 篇',
    title: 'MallocLab 篇',
    subtitle: '向白墙申请一片只容得下两个人的堆空间',
    date: '2026-12-18',
    labCode: 'Lab 07',
    defaultTags: ['ICS', 'MallocLab'],
    excerpt: '“这间教室用完了，记得 free 掉——考场顶峰见哦？”',
    stripFirstLine: true,
  },
  {
    file: 'labtest.txt',
    id: '08-labtest',
    order: 8,
    chapterLabel: '第 08 篇',
    title: 'LabTest 篇',
    subtitle: '新宿决战、二十六页试卷与倒转的怀表',
    date: '2026-12-24',
    labCode: 'Final Trial',
    defaultTags: ['ICS', 'LabTest'],
    excerpt: '“没有一刻为 ICS 的 LabTest 结束而哀悼，马上到来的是 ICS 的期末考试！”',
    stripFirstLine: true,
  },
];

function cleanInlineMarkdown(line, chapterId) {
  let s = line;

  // Fix specific unclosed backticks in attacklab发出版 without changing prose
  if (chapterId === '03-attacklab') {
    s = s
      .replace('通过反汇编`ctarget，我已经摸清了她给getbuf预留的缓冲区大小', '通过反汇编 `ctarget`，我已经摸清了她给 `getbuf` 预留的缓冲区大小')
      .replace('“`30 30 30 30..."', '“`30 30 30 30...`”')
      .replace('等待着%rdi被赋值', '等待着 `%rdi` 被赋值')
      .replace('把你的%rdi`打开', '把你的 `%rdi` 打开')
      .replace('屏幕上`rtarget`的一段特殊代码区', '屏幕上 `rtarget` 的一段特殊代码区');
  }

  // Convert balanced-check for any leftover odd backtick on a single line (just in case)
  const btCount = (s.match(/`/g) || []).length;
  if (btCount % 2 === 1) {
    s = s.replace(/`/g, '');
  }

  // Link BombLab inline footnotes (*1 .. *5)
  if (chapterId === '02-bomblab') {
    s = s.replace(/\s+\*([1-5])\s*$/g, ' <a class="fn-mark" href="#note-$1" id="fnref-$1">[$1]</a>');
    s = s.replace(/\s+\*([1-5])\s+/g, ' <a class="fn-mark" href="#note-$1" id="fnref-$1">[$1]</a> ');
  }

  return s;
}

function escapeYaml(str) {
  return `"${String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function countChineseAndWords(text) {
  const plain = text
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_#>-]/g, '')
    .replace(/\s+/g, '');
  return plain.length;
}

function isSceneBreak(trimmed) {
  return (
    trimmed === '……' ||
    trimmed === '...' ||
    trimmed === '......' ||
    trimmed === '。。。' ||
    trimmed === '---'
  );
}

function processChapter(cfg) {
  const raw = fs.readFileSync(path.join(SOURCE_DIR, cfg.file), 'utf8').replace(/\r\n/g, '\n');
  let lines = raw.split('\n');

  if (cfg.stripFirstLine) {
    lines = lines.slice(1);
  }

  // Trim leading/trailing empty lines
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();

  // Extract trailing author footnotes in BombLab
  const notes = [];
  if (cfg.id === '02-bomblab') {
    const sepIdx = lines.findIndex((l) => /^—{6,}$/.test(l.trim()));
    if (sepIdx !== -1) {
      const noteLines = lines.slice(sepIdx + 1).map((l) => l.trim()).filter(Boolean);
      lines = lines.slice(0, sepIdx);
      let current = null;
      for (const nl of noteLines) {
        const m = nl.match(/^\*([1-5])\s*(.*)$/);
        if (m) {
          if (current) notes.push(current);
          current = { num: Number(m[1]), text: m[2].trim() };
        } else if (current) {
          current.text += ' ' + nl;
        } else {
          notes.push({ num: 0, text: nl });
        }
      }
      if (current) notes.push(current);
    }
  }

  // Extract hashtags and trailing prev-post ID metadata from tail
  let sourceRef = '';
  const tagSet = new Set(cfg.defaultTags);
  while (lines.length) {
    const last = lines[lines.length - 1].trim();
    if (!last) {
      lines.pop();
      continue;
    }
    if (/^上篇\s*#?\s*\d+/.test(last)) {
      const idMatch = last.match(/(\d{6,})/);
      if (idMatch) sourceRef = `#${idMatch[1]}`;
      lines.pop();
      continue;
    }
    if (/^(#[\w\u4e00-\u9fa5]+\s*)+$/.test(last)) {
      for (const t of last.match(/#([\w\u4e00-\u9fa5]+)/g) || []) {
        const clean = t.slice(1).toLowerCase();
        if (!['ics', 'xk', 'cs'].includes(clean)) {
          tagSet.add(clean.toUpperCase());
        }
      }
      lines.pop();
      continue;
    }
    break;
  }

  // Format paragraphs and scene breaks cleanly for Markdown
  const outputBlocks = [];
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    if (isSceneBreak(trimmed)) {
      // Avoid consecutive scene breaks
      if (outputBlocks[outputBlocks.length - 1] !== '---') {
        outputBlocks.push('---');
      }
      continue;
    }

    // Format DataLab's English rule box as a neat blockquote
    if (
      cfg.id === '01-datalab' &&
      trimmed.startsWith('“Each ‘Expr’ is an expression')
    ) {
      const ruleLines = [trimmed];
      while (i + 1 < lines.length && /^[1-4]\./.test(lines[i + 1].trim())) {
        i++;
        ruleLines.push(lines[i].trim());
      }
      outputBlocks.push(ruleLines.map((l) => `> ${l}`).join('\n'));
      continue;
    }

    outputBlocks.push(cleanInlineMarkdown(trimmed, cfg.id));
  }

  const body = outputBlocks.join('\n\n') + '\n';
  const wordCount = countChineseAndWords(body);
  const readingMinutes = Math.max(1, Math.round(wordCount / 420));

  const frontmatter = [
    '---',
    `order: ${cfg.order}`,
    `chapterLabel: ${escapeYaml(cfg.chapterLabel)}`,
    `labCode: ${escapeYaml(cfg.labCode)}`,
    `title: ${escapeYaml(cfg.title)}`,
    `subtitle: ${escapeYaml(cfg.subtitle)}`,
    `date: ${escapeYaml(cfg.date)}`,
    `excerpt: ${escapeYaml(cfg.excerpt)}`,
    `wordCount: ${wordCount}`,
    `readingMinutes: ${readingMinutes}`,
    `tags: [${Array.from(tagSet).map(escapeYaml).join(', ')}]`,
  ];

  if (sourceRef) {
    frontmatter.push(`sourceRef: ${escapeYaml(sourceRef)}`);
  }

  if (notes.length) {
    frontmatter.push('notes:');
    for (const n of notes) {
      frontmatter.push(`  - num: ${n.num}`);
      frontmatter.push(`    text: ${escapeYaml(n.text)}`);
    }
  }

  frontmatter.push('---', '');

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${cfg.id}.md`), frontmatter.join('\n') + '\n' + body, 'utf8');
  return { id: cfg.id, title: cfg.title, wordCount, readingMinutes, notes: notes.length, sourceRef };
}

const results = CHAPTERS.map(processChapter);
const totalWords = results.reduce((sum, r) => sum + r.wordCount, 0);
console.log(`Imported ${results.length} chapters (${totalWords} chars):`);
for (const r of results) {
  console.log(`  - ${r.id}: ${r.title} (${r.wordCount} 字, ~${r.readingMinutes} 分钟${r.notes ? `, ${r.notes} 条注释` : ''}${r.sourceRef ? `, 上篇 ${r.sourceRef}` : ''})`);
}
