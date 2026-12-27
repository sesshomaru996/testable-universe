import data from '../generated.json';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { toString } from 'mdast-util-to-string';

export const { project, catalogue, languages } = data;
const extra = {
  en: {
    modelOnly: 'Model only', single: '1 hypothesis',
    all: 'All', clear: 'Reset', empty: 'Nothing here yet', latest: 'Latest verdicts',
    browse: 'Browse hypotheses', soon: 'Not open yet', minutes: 'min', model: 'Model',
    claim: 'Claim', baseline: 'Baseline', wrong: 'Refuted if', compatible: 'Compatible if',
    tolerance: 'Tolerance', runs: 'Recorded runs', sanity: 'Sanity check', data: 'Data',
    links: 'Related hypotheses', incoming: 'Linked from', copy: 'Copy', copied: 'Copied',
    instructions: 'Run from the project folder. On Windows, use py if python is unavailable.',
    first: 'First time? Download the project first', guide: 'How to download and run a test',
    waiting: 'Waiting for a run or independent check', more: 'Other tests to rerun',
  },
  vi: {
    modelOnly: 'Chỉ trong mô hình',
    all: 'Tất cả', clear: 'Đặt lại', empty: 'Chưa có gì ở đây', latest: 'Kết luận mới nhất',
    browse: 'Xem các giả thuyết', soon: 'Chưa mở', minutes: 'phút', model: 'Mô hình',
    claim: 'Mệnh đề', baseline: 'Mốc so sánh', wrong: 'Bị bác nếu', compatible: 'Tương thích nếu',
    tolerance: 'Sai số cho phép', runs: 'Các lần chạy', sanity: 'Kiểm tra đối chiếu', data: 'Dữ liệu',
    links: 'Giả thuyết liên quan', incoming: 'Được dẫn bởi', copy: 'Sao chép', copied: 'Đã chép',
    instructions: 'Chạy lệnh từ thư mục dự án. Trên Windows, nếu không có python thì dùng py.',
    first: 'Lần đầu chạy? Tải dự án về máy trước', guide: 'Cách tải dự án và chạy phép thử',
    waiting: 'Chờ chạy hoặc kiểm tra độc lập', more: 'Các phép thử khác có thể chạy lại',
    M0: 'chưa chạy', M1: 'chỉ tác giả chạy', M2: 'người khác đã chạy lại', M3: 'người khác đã viết lại',
  },
};

// Map checker vocabulary to interface keys, never derive a verdict from a run.
function resultKey(verdict) {
  const word = verdict.split(/[ :,]/)[0];
  return ({ not: 'not_run', needs: 'rerun' })[word] ?? word;
}

export function localize(lang) {
  const ui = { ...extra[lang], ...data.ui[lang] };
  const items = data.items.map(h => {
    const page = h.pages[lang];
    const blocks = fromMarkdown(page.body).children;
    const lead = blocks.find(b => b.type === 'paragraph')?.children ?? [];
    const summary = toString(lead[0]?.type === 'strong' && lead.length > 1 ? lead.slice(1) : lead).trim();
    const tests = h.tests.map(t => {
      const key = resultKey(t.verdict);
      const current = t.runs.filter(r => r.version === h.version);
      const verdict = ui['label.' + key] ?? t.verdict;
      return { ...t, key, label: t.about === 'model' ? ui.modelOnly + ' · ' + verdict : verdict,
        latest: current.map(r => r.ran_on).sort().at(-1),
        waiting: h.stage !== 'closed' && (['void', 'rerun', 'not_run'].includes(key) ||
          !current.some(r => r.independent_of_author)) };
    });
    const code = h.model.split(' ')[0];
    return { ...h, page, blocks, summary, tests, href: `/${lang}/h/${h.id}/`,
      modelText: ui[code] ? code + ' · ' + ui[code] : h.model,
      available: Object.keys(h.pages).filter(c => h.pages[c].state !== 'missing'),
      levelText: catalogue.levels.find(l => l.id === h.level)[lang],
      results: tests.length ? tests.map(t => t.key) : ['untestable'],
      waiting: tests.some(t => t.waiting) };
  }).sort((a,b) => Number(b.waiting) - Number(a.waiting));
  return { lang, ui, items, base: '/' + lang + '/' };
}
