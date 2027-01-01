import data from '../generated.json';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { toString } from 'mdast-util-to-string';

export const { project, catalogue, languages, translations, facts } = data;
// Publication date of each reader article, newest first. A new article adds one line here.
export const articleDates = {
  'universe-as-a-cell': '2027-01-01',
  'when-were-the-laws-set': '2026-12-30',
  relativity: '2026-12-29', 'space-and-time': '2026-12-29',
  'matter-or-mind': '2026-12-28', 'more-than-one-time': '2026-12-28', 'origin-of-the-universe': '2026-12-28',
  'faster-than-light': '2026-12-27', 'black-holes': '2026-12-27',
};
export const readerPaths = Object.keys(articleDates);
export const paths = ['', 'hypotheses', 'tests', 'rerun', 'submit', 'subscribe', 'rules', 'translate', 'facts', 'about', 'guide', ...readerPaths, 'contact', ...data.items.map(h => 'h/'+h.id)];

export function pageUrl(lang, path = '') {
  const base = lang === 'en' ? '/' : `/${lang}/`;
  return path ? base + path + '/' : base;
}

const extra = {
  en: {
    'reader.note':'Articles gather what is already known. They are not hypotheses, so there is no test to run.', 'reader.more':'Read',
    'short.tests':'Tests',
    'nav.about':'About', 'nav.guide':'Guide', 'nav.contact':'Contact', 'nav.rerun':'Rerun a test',
    noMatch: 'No matches for these filters', copyFailed: 'Copy failed. Copy the selected command manually.',
    contribute: 'Help translate a page', closed: 'New hypothesis submissions are not open yet.',
    statistic: 'Test statistic', modelOnly: 'Model only', single: '1 hypothesis',
    all: 'All', clear: 'Reset', empty: 'Nothing here yet', latest: 'What’s new', 'new.article': 'Article', 'new.hypothesis': 'Hypothesis',
    browse: 'Browse hypotheses', soon: 'Not open yet', minutes: 'min', model: 'Model',
    claim: 'Claim', baseline: 'Baseline', wrong: 'Refuted if', compatible: 'Compatible if',
    tolerance: 'Tolerance', runs: 'Recorded runs', sanity: 'Sanity check', data: 'Data',
    links: 'Related hypotheses', incoming: 'Linked from', copy: 'Copy', copied: 'Copied',
    instructions: 'Run from the project folder. On Windows, use py if python is unavailable.',
    first: 'First time? Download the project first', guide: 'How to download and run a test',
    waiting: 'Waiting for a run or independent check', more: 'Other tests to rerun',
    'nav.translate': 'Translate',
    intake: 'The form is not open yet. Please don’t send a new hypothesis by GitHub pull request: it would be public right away.',
    process: 'What happens to a submission?',
    steps: [
      'Send text only, without files or code. It goes into a private queue. Automated checks catch missing fields and other errors.',
      'AI screening is currently off.',
      'The project owner reads every submission and can approve it, ask questions or explain why it was declined.',
      'After approval, an administrator adds it to the public repository. The page goes live after the usual checks. Approval means the format is right, not that the idea is true.',
    ],
    status: 'Translation status', pr: 'Send a translation now by pull request',
    own: 'Or do the work yourself and send a pull request',
    ownText: 'For a model, a rerun of a test, a correction or a translation you can do all the work and open a pull request on GitHub. It is public the moment you open it. A new hypothesis still goes through the form above.',
    ownSteps: [
      'Fork the repository and make your change on a new branch.',
      'Run python tools/check.py and python tools/test_tools.py. Both must pass.',
      'Open a pull request and fill in the template, including which AI helped. A person reads it before it is merged.',
    ],
    ownRepo: 'Open the repository on GitHub', ownGuide: 'How a page is written',
    prepare: 'From the project folder, check the status. Use templates/index.vi.md to write index.<code>.md in the hypothesis folder.',
    stamp: 'Replace <code> with the language code and <id> with the hypothesis ID. Stamp the translation, run the checks, then open a pull request for the language keeper to review.',
    api: 'Read the API files', read: 'These static JSON files need no key. The translation file contains the English text and its source_hash. Keep every number reference, link, command, heading and bold label.',
    send: 'Sending via POST /v1/translations is not open yet. When it opens, use templates/translation.json with the same source_hash. Both routes use the same checks and review.',
  },
  vi: {
    'reader.note':'Bài viết tổng hợp những điều đã biết. Đây không phải giả thuyết nên không có phép thử để chạy.', 'reader.more':'Đọc bài',
    'short.catalogue':'Giả thuyết', 'short.tests':'Phép thử',
    'nav.about':'Giới thiệu', 'nav.guide':'Hướng dẫn', 'nav.contact':'Liên hệ', 'nav.rerun':'Chạy lại phép thử',
    noMatch: 'Không có kết quả khớp với bộ lọc', copyFailed: 'Không sao chép được. Hãy tự sao chép lệnh đã chọn.',
    contribute: 'Giúp dịch một trang', closed: 'Chưa mở nhận giả thuyết mới.',
    statistic: 'Giá trị thống kê', modelOnly: 'Chỉ trong mô hình',
    all: 'Tất cả', clear: 'Đặt lại', empty: 'Chưa có gì ở đây', latest: 'Mới nhất', 'new.article': 'Bài viết', 'new.hypothesis': 'Giả thuyết',
    browse: 'Xem các giả thuyết', soon: 'Chưa mở', minutes: 'phút', model: 'Mô hình',
    claim: 'Mệnh đề', baseline: 'Mốc so sánh', wrong: 'Bị bác nếu', compatible: 'Tương thích nếu',
    tolerance: 'Sai số cho phép', runs: 'Các lần chạy', sanity: 'Kiểm tra đối chiếu', data: 'Dữ liệu',
    links: 'Giả thuyết liên quan', incoming: 'Được dẫn bởi', copy: 'Sao chép', copied: 'Đã chép',
    instructions: 'Chạy lệnh từ thư mục dự án. Trên Windows, nếu không có python thì dùng py.',
    first: 'Lần đầu chạy? Tải dự án về máy trước', guide: 'Cách tải dự án và chạy phép thử',
    waiting: 'Chờ chạy hoặc kiểm tra độc lập', more: 'Các phép thử khác có thể chạy lại',
    'nav.translate': 'Dịch trang',
    intake: 'Biểu mẫu chưa mở. Đừng gửi giả thuyết mới bằng pull request trên GitHub vì bài sẽ công khai ngay.',
    process: 'Bài gửi được xử lý thế nào?',
    steps: [
      'Chỉ gửi văn bản, không kèm tệp hay mã. Bài vào hàng chờ riêng tư. Máy kiểm tra xem bài có thiếu mục hay mắc lỗi khác không.',
      'Hiện dự án không dùng AI để sàng lọc bài.',
      'Chủ dự án đọc từng bài rồi duyệt, hỏi thêm hoặc từ chối và nêu lý do.',
      'Sau khi duyệt, quản trị viên đưa bài vào kho công khai. Trang lên mạng sau khi qua các kiểm tra như thường lệ. Được duyệt chỉ có nghĩa là đúng mẫu, không có nghĩa là giả thuyết đúng.',
    ],
    own: 'Hoặc tự làm trọn vẹn rồi gửi pull request',
    ownText: 'Với mô hình, kết quả chạy lại phép thử, bản sửa lỗi hay bản dịch, bạn có thể tự làm hết và mở pull request trên GitHub. Nội dung công khai ngay khi bạn mở. Giả thuyết mới thì vẫn gửi qua biểu mẫu ở trên.',
    ownSteps: [
      'Fork kho mã và sửa trên một nhánh mới.',
      'Chạy python tools/check.py và python tools/test_tools.py. Cả hai phải qua.',
      'Mở pull request và điền mẫu, ghi rõ AI nào đã giúp. Một người đọc trước khi gộp.',
    ],
    ownRepo: 'Mở kho trên GitHub', ownGuide: 'Cách viết một trang',
    status: 'Tình trạng bản dịch', pr: 'Gửi bản dịch ngay bằng pull request',
    prepare: 'Trong thư mục dự án, kiểm tra tình trạng bản dịch. Dựa vào templates/index.vi.md để viết index.<code>.md trong thư mục giả thuyết.',
    stamp: 'Thay <code> bằng mã ngôn ngữ và <id> bằng mã giả thuyết. Ghi dấu bản gốc, chạy kiểm tra rồi mở pull request để người phụ trách ngôn ngữ xem xét.',
    api: 'Đọc các tệp API', read: 'Bạn không cần khoá để đọc các tệp JSON tĩnh này. Tệp dành cho người dịch có bản tiếng Anh và dấu source_hash của bản đó. Giữ đủ mọi chỗ gọi số, liên kết, câu lệnh, tiêu đề và chữ đậm.',
    send: 'Chưa thể gửi qua POST /v1/translations. Khi mở, hãy dùng templates/translation.json và giữ nguyên source_hash. Cả hai cách gửi đều qua cùng các bước kiểm tra và xét duyệt.',
    M0: 'chưa chạy', M1: 'chỉ tác giả chạy', M2: 'người khác đã chạy lại', M3: 'người khác đã viết lại',
  },
};

// Map checker vocabulary to interface keys, never derive a verdict from a run.
function resultKey(verdict) {
  const word = verdict.split(/[ :,]/)[0];
  return ({ not: 'not_run', needs: 'rerun' })[word] ?? word;
}

// CommonMark sees pipe tables as paragraphs. Keep inline markdown in each cell.
export function article(body) {
  return fromMarkdown(body).children.map((node,i) => {
    if (node.type === 'heading') return { ...node, id:'section-'+i, title:toString(node) };
    if (node.type !== 'paragraph') return node;
    const lines = body.slice(node.position.start.offset,node.position.end.offset).split(/\r?\n/);
    if (!lines[0].includes('|') || !lines[1]?.includes('|')) return node;
    const rows = lines.map(line => line.trim().replace(/^\||(?<!\\)\|$/g,'').split(/(?<!\\)\|/).map(s => s.trim()));
    const [header,rule,...rest] = rows;
    if (rule.length !== header.length || !rule.every(s => /^:?-+:?$/.test(s))) return node;
    const cells = row => header.map((_,j) => fromMarkdown(row[j] ?? '').children[0]?.children ?? []);
    return { type:'table', header:cells(header), rows:rest.map(cells) };
  });
}

export function interfaceText(lang) {
  return { ...extra[lang], ...data.ui[lang], 'nav.subscribe': lang === 'vi' ? 'Nhận bài qua email' : 'Email updates',
    'nav.submit': lang === 'vi' ? 'Đóng góp' : 'Contribute' };
}

export function localize(lang) {
  const ui = interfaceText(lang);
  const items = data.items.map(h => {
    const page = h.pages[lang];
    const blocks = article(page.body);
    const lead = blocks.find(b => b.type === 'paragraph')?.children ?? [];
    const summary = toString(lead[0]?.type === 'strong' && lead.length > 1 ? lead.slice(1) : lead).trim();
    const tests = h.tests.map(t => {
      const key = resultKey(t.verdict);
      const current = t.runs.filter(r => r.version === h.version);
      const verdict = ui['label.' + key] ?? t.verdict;
      current.sort((a,b) => a.value - b.value); // Same middle run as check.verdict.
      return { ...t, key, middle: current[Math.floor(current.length / 2)], label: t.about === 'model' ? ui.modelOnly + ' · ' + verdict : verdict,
        latest: current.map(r => r.ran_on).sort().at(-1),
        waiting: h.stage !== 'closed' && (['void', 'rerun', 'not_run'].includes(key) ||
          !current.some(r => r.independent_of_author)) };
    });
    const code = h.model.split(' ')[0];
    return { ...h, page, blocks, summary, tests, href: pageUrl(lang, 'h/'+h.id),
      modelText: ui[code] ? code + ' · ' + ui[code] : h.model,
      available: Object.keys(h.pages).filter(c => h.pages[c].state !== 'missing'),
      levelText: catalogue.levels.find(l => l.id === h.level)[lang],
      results: tests.length ? tests.map(t => t.key) : ['untestable'],
      waiting: tests.some(t => t.waiting) };
  }).sort((a,b) => Number(b.waiting) - Number(a.waiting));
  return { lang, ui, items, base: pageUrl(lang) };
}
