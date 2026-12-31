// One-off script (not part of the build) to generate realistic, professional-
// looking one to two page PDFs for the fictional Notices/Forms demo content.
// Each PDF is hand-built (no dependency) with a letterhead, ruled sections,
// and either narrative body text (notices/minutes) or fillable field rows
// (forms), using only core PDF primitives (text + vector lines/rects).
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

// Form fields live in one place so the PDFs and the HTML versions of each form
// (src/app/[locale]/forms/[slug]/) can never disagree about what a form asks.
const FORM_DEFS = JSON.parse(readFileSync(new URL('../src/lib/formDefinitions.json', import.meta.url), 'utf8'));

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 56;

const NAVY = '0.078 0.114 0.216'; // ~ #14203C
const RED = '0.616 0.145 0.157'; // ~ #9D2528
const GRAY = '0.35 0.35 0.35';
const LIGHT_GRAY = '0.55 0.55 0.55';
const RULE_GRAY = '0.75 0.75 0.75';

const ORG = {
  name: 'Freedom Ridge Veterans Resource Center',
  address: '1450 Sample Address Drive, Suite 200, Sacramento, CA 95814',
  phone: '(916) 555-0142',
  email: 'connect@freedomridgevrc.example',
  ein: 'EIN 87-0000000',
};

function esc(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLine(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) {
      lines.push(line.trim());
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

// ---- low-level drawing ops, collected per page ----
function makePage() {
  const ops = [];
  return {
    ops,
    text(x, y, size, str, { font = 'F2', color = GRAY, spacing = 0 } = {}) {
      ops.push(`${color[0] !== undefined ? '' : ''}`);
      ops.push(`${colorOp(color)} rg`);
      ops.push(`BT /${font} ${size} Tf ${spacing ? spacing + ' Tc ' : ''}${x} ${y} Td (${esc(str)}) Tj ET`);
    },
    line(x1, y1, x2, y2, { width = 1, color = RULE_GRAY } = {}) {
      ops.push(`${width} w ${colorOp(color)} RG ${x1} ${y1} m ${x2} ${y2} l S`);
    },
    rect(x, y, w, h, { fill, stroke, lineWidth = 1 } = {}) {
      if (fill) ops.push(`${colorOp(fill)} rg ${x} ${y} ${w} ${h} re f`);
      if (stroke) ops.push(`${lineWidth} w ${colorOp(stroke)} RG ${x} ${y} ${w} ${h} re S`);
    },
  };
}
function colorOp(c) {
  return c;
}

function drawLetterhead(p, { title, subtitle }) {
  let y = PAGE_H - MARGIN;
  // navy rule bar
  p.rect(0, PAGE_H - 10, PAGE_W, 10, { fill: NAVY });
  y -= 6;
  p.text(MARGIN, y, 15, ORG.name, { font: 'F1', color: NAVY });
  y -= 15;
  p.text(MARGIN, y, 9, ORG.address, { font: 'F2', color: GRAY });
  y -= 12;
  p.text(MARGIN, y, 9, `${ORG.phone}  |  ${ORG.email}  |  ${ORG.ein}`, { font: 'F2', color: GRAY });
  y -= 10;
  p.line(MARGIN, y, PAGE_W - MARGIN, y, { width: 1.5, color: RED });
  y -= 26;
  p.text(MARGIN, y, 18, title, { font: 'F1', color: NAVY });
  y -= 5;
  if (subtitle) {
    y -= 16;
    p.text(MARGIN, y, 11, subtitle, { font: 'F2', color: GRAY });
  }
  y -= 14;
  return y;
}

function drawFooter(p, { pageNum = 1, totalPages = 1, footNote } = {}) {
  const y = MARGIN - 22;
  p.line(MARGIN, y + 14, PAGE_W - MARGIN, y + 14, { width: 0.5, color: RULE_GRAY });
  p.text(MARGIN, y, 8, footNote || 'Fictional demo content for Freedom Ridge Veterans Resource Center.', {
    font: 'F2',
    color: LIGHT_GRAY,
  });
  p.text(PAGE_W - MARGIN - 60, y, 8, `Page ${pageNum} of ${totalPages}`, { font: 'F2', color: LIGHT_GRAY });
}

function drawParagraphs(p, startY, paragraphs) {
  let y = startY;
  for (const para of paragraphs) {
    if (para.heading) {
      y -= 6;
      p.text(MARGIN, y, 12, para.heading, { font: 'F1', color: NAVY });
      y -= 14;
      continue;
    }
    if (para.bullet) {
      for (const wrapped of wrapLine(para.bullet, 90)) {
        p.text(MARGIN + 14, y, 10.5, `•  ${wrapped}`, { font: 'F2', color: GRAY });
        y -= 15;
      }
      continue;
    }
    for (const wrapped of wrapLine(para.text, 92)) {
      p.text(MARGIN, y, 10.5, wrapped, { font: 'F2', color: GRAY });
      y -= 15;
    }
    y -= 8;
  }
  return y;
}

// Draws a labeled fillable field: label above a ruled line, with room to write.
function drawField(p, x, y, w, label) {
  p.text(x, y + 4, 8, label.toUpperCase(), { font: 'F2', color: LIGHT_GRAY });
  p.line(x, y - 4, x + w, y - 4, { width: 0.75, color: RULE_GRAY });
  return y - 4;
}

function drawCheckbox(p, x, y, label) {
  p.rect(x, y - 8, 10, 10, { stroke: GRAY, lineWidth: 0.75 });
  p.text(x + 16, y - 6, 10, label, { font: 'F2', color: GRAY });
}

function drawSectionHeading(p, y, num, title) {
  p.rect(MARGIN, y - 14, PAGE_W - MARGIN * 2, 20, { fill: '0.933 0.925 0.898' });
  p.text(MARGIN + 8, y - 8, 11, `${num}.  ${title}`, { font: 'F1', color: NAVY });
  return y - 14 - 14;
}

// ---- form builder: renders a fillable-style form with field rows ----
function buildFormPage({ title, subtitle, sections, footNote }) {
  const p = makePage();
  p.title = title;
  let y = drawLetterhead(p, { title, subtitle });
  y -= 6;

  for (const section of sections) {
    if (y < 140) break; // single-page budget guard
    y = drawSectionHeading(p, y, section.num, section.title);
    y -= 6;
    const rowH = 34;
    for (const row of section.fields) {
      if (row.type === 'checkrow') {
        p.text(MARGIN, y + 4, 8, row.label.toUpperCase(), { font: 'F2', color: LIGHT_GRAY });
        y -= 12;
        let cx = MARGIN;
        for (const opt of row.options) {
          drawCheckbox(p, cx, y + 2, opt);
          cx += 18 + opt.length * 5.6 + 22;
        }
        y -= 22;
        continue;
      }
      if (row.cols) {
        const totalW = PAGE_W - MARGIN * 2;
        const gap = 18;
        const colW = (totalW - gap * (row.cols.length - 1)) / row.cols.length;
        let cx = MARGIN;
        for (const label of row.cols) {
          drawField(p, cx, y, colW, label);
          cx += colW + gap;
        }
        y -= rowH;
        continue;
      }
      drawField(p, MARGIN, y, PAGE_W - MARGIN * 2, row.label);
      y -= rowH;
    }
    y -= 6;
  }

  // signature block
  if (y > 110) {
    y -= 10;
    drawField(p, MARGIN, y, 260, 'Signature');
    drawField(p, MARGIN + 290, y, PAGE_W - MARGIN * 2 - 290, 'Date');
    y -= 34;
  }

  drawFooter(p, { footNote });
  return p;
}

// ---- narrative builder: for notices, agendas, minutes ----
function buildNoticePage({ title, subtitle, paragraphs, footNote }) {
  const p = makePage();
  p.title = title;
  let y = drawLetterhead(p, { title, subtitle });
  y -= 8;
  drawParagraphs(p, y, paragraphs);
  drawFooter(p, { footNote });
  return p;
}

function buildAgendaPage({ title, subtitle, meta, items, footNote }) {
  const p = makePage();
  p.title = title;
  let y = drawLetterhead(p, { title, subtitle });
  y -= 4;

  for (const [label, value] of meta) {
    p.text(MARGIN, y, 10, `${label}:`, { font: 'F1', color: NAVY });
    p.text(MARGIN + 100, y, 10, value, { font: 'F2', color: GRAY });
    y -= 16;
  }
  y -= 6;
  p.line(MARGIN, y, PAGE_W - MARGIN, y, { width: 0.75, color: RULE_GRAY });
  y -= 20;

  p.text(MARGIN, y, 12, 'Agenda Items', { font: 'F1', color: NAVY });
  y -= 20;

  items.forEach((item, i) => {
    p.text(MARGIN, y, 10.5, `${i + 1}.`, { font: 'F1', color: RED });
    for (const [li, wrapped] of wrapLine(item, 86).entries()) {
      p.text(MARGIN + 20, y, 10.5, wrapped, { font: 'F2', color: GRAY });
      y -= 15;
    }
    y -= 6;
  });

  drawFooter(p, { footNote });
  return p;
}

// ---- PDF assembly ----
function assemblePdf(pages) {
  const objects = [];
  const pageObjIds = [];
  let nextId = 1;

  // reserve ids for catalog(1) and pages(2)
  const catalogId = nextId++;
  const pagesId = nextId++;
  const fontBoldId = nextId++;
  const fontRegId = nextId++;
  const infoId = nextId++;

  const pageContentIds = [];
  const pageIds = [];
  for (let i = 0; i < pages.length; i++) {
    pageIds.push(nextId++);
    pageContentIds.push(nextId++);
  }

  // /Lang and a /Title shown in the window bar (DisplayDocTitle) are the two
  // PDF accessibility checks this hand-built file can honestly pass. It has no
  // tag tree, so it does NOT claim /MarkInfo << /Marked true >>; the HTML
  // version of each form is the accessible alternative.
  objects.push({
    id: catalogId,
    body: `<< /Type /Catalog /Pages ${pagesId} 0 R /Lang (en-US) /ViewerPreferences << /DisplayDocTitle true >> >>`,
  });
  objects.push({
    id: infoId,
    body: `<< /Title (${esc(pages[0].title || '')}) /Author (${esc(ORG.name)}) /Subject (Fictional demo document) >>`,
  });
  objects.push({
    id: pagesId,
    body: `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`,
  });
  objects.push({ id: fontBoldId, body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>' });
  objects.push({ id: fontRegId, body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>' });

  pages.forEach((p, i) => {
    const content = p.ops.join('\n');
    objects.push({
      id: pageIds[i],
      body: `<< /Type /Page /Parent ${pagesId} 0 R /Resources << /Font << /F1 ${fontBoldId} 0 R /F2 ${fontRegId} 0 R >> >> /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Contents ${pageContentIds[i]} 0 R >>`,
    });
    objects.push({ id: pageContentIds[i], body: `<< /Length ${content.length} >>\nstream\n${content}\nendstream` });
  });

  objects.sort((a, b) => a.id - b.id);

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets[obj.id] = pdf.length;
    pdf += `${obj.id} 0 obj\n${obj.body}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  const maxId = objects.length + 3; // +headroom, actual count below
  const count = objects[objects.length - 1].id + 1;
  pdf += `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let id = 1; id < count; id++) {
    pdf += `${String(offsets[id] || 0).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${count} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}

function writePdf(file, pages) {
  mkdirSync(file.substring(0, file.lastIndexOf('/')), { recursive: true });
  writeFileSync(file, assemblePdf(pages), 'latin1');
  console.log('wrote', file);
}

// ============================================================
// Document definitions
// ============================================================

// --- Notices ---
writePdf('public/documents/notices/2026-08-board-meeting-agenda.pdf', [
  buildAgendaPage({
    title: 'Q3 2026 Board of Directors Meeting Agenda',
    subtitle: 'Regular quarterly meeting, open to the public',
    meta: [
      ['Date', 'August 12, 2026'],
      ['Time', '5:30 PM to 7:00 PM'],
      ['Location', 'Freedom Ridge VRC, Community Room A, 1450 Sample Address Drive, Sacramento, CA'],
    ],
    items: [
      'Call to order and roll call of directors',
      'Approval of minutes from the prior quarterly meeting',
      'FY2026 budget review and mid-year financial summary',
      'New housing partnership update, including HUD-VASH coordination and unit availability',
      'Program updates from Benefits and Claims, Employment, and Mental Health services',
      'Public comment period (three minutes per speaker)',
      'Old business and new business',
      'Adjournment',
    ],
    footNote: 'Members of the public are welcome to attend and may sign up for public comment at the door.',
  }),
]);

writePdf('public/documents/notices/2026-06-advisory-board-minutes.pdf', [
  buildNoticePage({
    title: 'Community Advisory Board Meeting Minutes',
    subtitle: 'June 18, 2026',
    paragraphs: [
      { heading: 'Attendance' },
      { text: 'Seven of nine Community Advisory Board members were present, along with two Freedom Ridge VRC staff liaisons. A quorum was confirmed at 5:35 PM.' },
      { heading: 'Employment Partnership Pilot' },
      { text: 'Staff reported on the six-month employment partnership pilot with three regional employers. Twenty-two veterans have completed intake, fourteen have been placed in interviews, and nine have accepted offers to date. The board discussed expanding the pilot to include two additional employer partners in the fall.' },
      { heading: 'Volunteer Recruitment' },
      { text: 'The board reviewed current volunteer capacity across mentoring, event support, and administrative roles. A recruitment push tied to the fall Stand Down event was approved.' },
      { heading: 'Outreach Calendar' },
      { text: 'Upcoming outreach activities were reviewed, including tabling at two community events and a planned info session at the regional VA clinic.' },
      { heading: 'Action Items' },
      { bullet: 'Staff to draft expanded employer partnership proposal for board review by August.' },
      { bullet: 'Volunteer coordinator to finalize fall recruitment materials by July 15.' },
      { bullet: 'Outreach calendar to be circulated to all board members by end of month.' },
      { heading: 'Adjournment' },
      { text: 'Meeting adjourned at 6:48 PM. Minutes recorded and approved unanimously by the Community Advisory Board.' },
    ],
  }),
]);

writePdf('public/documents/notices/2026-nondiscrimination-notice.pdf', [
  buildNoticePage({
    title: 'Annual Public Notice of Nondiscrimination',
    subtitle: 'Effective January 5, 2026',
    paragraphs: [
      {
        text: 'Freedom Ridge Veterans Resource Center does not discriminate on the basis of race, color, national origin, sex, age, disability, religion, or veteran discharge status in the admission, access to, or treatment of individuals in its programs and services.',
      },
      {
        text: 'This policy applies to all programs offered by Freedom Ridge Veterans Resource Center, including benefits and claims assistance, housing navigation, employment services, and mental health support.',
      },
      { heading: 'Filing a Complaint' },
      {
        text: 'Any individual who believes they have been subjected to discrimination may file a complaint with our office. Complaints should be submitted in writing and include the name and contact information of the person filing, a description of the alleged discriminatory action, and the date it occurred.',
      },
      {
        text: `Complaints may be mailed to ${ORG.address}, emailed to ${ORG.email}, or delivered in person to our front desk during regular business hours.`,
      },
      { heading: 'Auxiliary Aids and Services' },
      {
        text: 'Auxiliary aids and services, including alternate formats and interpretation, are available upon request to ensure effective communication with individuals with disabilities or limited English proficiency. Requests should be made at least five business days in advance when possible.',
      },
      {
        text: 'This notice is reviewed and reissued annually in accordance with our nondiscrimination policy.',
      },
    ],
  }),
]);

writePdf('public/documents/notices/2026-05-extended-hours-notice.pdf', [
  buildNoticePage({
    title: 'Public Notice: Extended Saturday Intake Hours',
    subtitle: 'Effective May 2026',
    paragraphs: [
      {
        text: 'Freedom Ridge Veterans Resource Center is pleased to announce extended walk-in intake hours on Saturdays, effective May 1, 2026.',
      },
      { heading: 'New Saturday Hours' },
      { text: 'Saturdays, 9:00 AM to 1:00 PM, by appointment.' },
      { heading: 'How to Schedule' },
      {
        text: `Saturday intake slots are limited and available by appointment only. To reserve a slot, call our office at ${ORG.phone} or email ${ORG.email} at least 48 hours in advance.`,
      },
      { heading: 'What to Bring' },
      { bullet: 'A valid government-issued photo ID' },
      { bullet: 'DD-214 or other discharge documentation, if available' },
      { bullet: 'Any prior VA correspondence related to your claim or benefits' },
      {
        text: 'Weekday hours remain unchanged. See our Contact page for full weekly hours and directions.',
      },
    ],
  }),
]);

writePdf('public/documents/notices/2026-11-board-meeting-agenda.pdf', [
  buildAgendaPage({
    title: 'Q4 2026 Board of Directors Meeting Agenda',
    subtitle: 'Regular quarterly meeting, open to the public',
    meta: [
      ['Date', 'November 10, 2026'],
      ['Time', '5:30 PM to 7:00 PM'],
      ['Location', 'Freedom Ridge VRC, Community Room A, 1450 Sample Address Drive, Sacramento, CA'],
    ],
    items: [
      'Call to order and roll call of directors',
      'Approval of minutes from the Q3 2026 meeting',
      'Annual independent audit report and findings',
      '2027 program budget discussion and preliminary approval',
      'Year-end fundraising and donor stewardship update',
      'Staffing plan for 2027',
      'Public comment period (three minutes per speaker)',
      'Old business and new business',
      'Adjournment',
    ],
    footNote: 'Members of the public are welcome to attend and may sign up for public comment at the door.',
  }),
]);

// --- Forms ---
// Row shapes from formDefinitions.json, mapped onto the drawing primitives:
// several fields in a row become columns, a choice becomes a checkbox row, and
// a "line" is an extra blank writing line under a long answer.
function toPdfSections(sections) {
  return sections.map((section, i) => ({
    num: i + 1,
    title: section.title,
    fields: section.rows.map((row) => {
      if (row.length > 1) return { cols: row.map((f) => f.label) };
      const [f] = row;
      if (f.type === 'choice') return { type: 'checkrow', label: f.label, options: f.options };
      if (f.type === 'line') return { label: '' };
      return { label: f.label };
    }),
  }));
}

for (const [slug, { en }] of Object.entries(FORM_DEFS)) {
  writePdf(`public/documents/forms/${slug}-form.pdf`, [
    buildFormPage({
      title: en.title,
      subtitle: en.subtitle,
      sections: toPdfSections(en.sections),
      footNote: en.footNote,
    }),
  ]);
}
