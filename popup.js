// ─── Cấu trúc khảo sát TDTU: 5 mục, 16 câu (3+3+4+5+1) ───
const SURVEY_DATA = [
  {
    roman: 'I',
    label: {
      vi: 'NĂNG LỰC GIẢNG VIÊN, HIỆU QUẢ CHUYÊN MÔN VÀ ĐỘNG LỰC HỌC TẬP CỦA SINH VIÊN',
      en: 'LECTURER COMPETENCE, PROFESSIONAL EFFECTIVENESS, AND STUDENT LEARNING MOTIVATION',
    },
    questions: [
      {
        vi: 'Anh/Chị hài lòng với kiến thức chuyên môn (hoặc kỹ năng đối với các môn thực hành) do giảng viên truyền đạt.',
        en: 'You are satisfied with the professional knowledge (or practical skills for hands-on courses) provided by the lecturer.',
      },
      {
        vi: 'Anh/Chị hài lòng với kỹ năng giảng dạy, và sự tự tin của giảng viên được thể hiện trong quá trình giảng dạy.',
        en: 'You are satisfied with the teaching skills and confidence demonstrated by the lecturer during the teaching process.',
      },
      {
        vi: 'Giảng viên truyền được cảm hứng/đam mê trong việc học.',
        en: 'The lecturer is inspiring and passionate about teaching and learning.',
      },
    ],
  },
  {
    roman: 'II',
    label: {
      vi: 'THÁI ĐỘ VÀ SỰ NHIỆT TÌNH TRONG GIẢNG DẠY CỦA GIẢNG VIÊN',
      en: "LECTURER'S ATTITUDE AND ENTHUSIASM IN TEACHING",
    },
    questions: [
      {
        vi: 'Anh/Chị hài lòng với sự nhiệt tình trong giảng dạy của giảng viên.',
        en: "You are satisfied with the lecturer's enthusiasm in teaching.",
      },
      {
        vi: 'Giảng viên sẵn sàng trao đổi và trả lời các câu hỏi của sinh viên.',
        en: "The lecturer is prepared to engage in discussions and address students' questions.",
      },
      {
        vi: 'Giảng viên có thái độ giảng dạy nghiêm túc, ứng xử đúng mực đối với sinh viên.',
        en: 'The lecturer displays a dedicated teaching approach and behave appropriately towards students.',
      },
    ],
  },
  {
    roman: 'III',
    label: {
      vi: 'CÁCH TỔ CHỨC VÀ HIỆU QUẢ GIẢNG DẠY CỦA GIẢNG VIÊN',
      en: 'ORGANIZATION AND TEACHING EFFECTIVENESS OF LECTURER',
    },
    questions: [
      {
        vi: 'Giảng viên chuẩn bị tài liệu giảng dạy tốt, đầy đủ, cập nhật đầy đủ thông tin liên quan đến môn học.',
        en: 'The lecturer prepares high-quality and comprehensive teaching materials, consistently updating course-related information.',
      },
      {
        vi: 'Giảng viên giảng dạy lôi cuốn, rõ ràng, dễ hiểu, dễ ghi chú.',
        en: 'The lecturer teaches in an engaging, clear, and easily understandable manner, making it conducive for note-taking.',
      },
      {
        vi: 'Giảng viên sử dụng hiệu quả thời gian giảng dạy, không để thời gian trống.',
        en: 'The lecturer utilizes their teaching time efficiently, avoiding empty periods.',
      },
      {
        vi: 'Giảng viên có các hoạt động hỗ trợ sinh viên hiểu bài sau khi kết thúc mỗi bài giảng.',
        en: 'The lecturer incorporates activities to assist students in grasping the lesson after each lecture.',
      },
    ],
  },
  {
    roman: 'IV',
    label: {
      vi: 'MỞ RỘNG, GẮN KẾT NỘI DUNG BÀI GIẢNG VỚI NGÀNH HỌC',
      en: 'EXPAND AND CORRELATE LECTURE CONTENT WITH THE COURSE CURRICULUM',
    },
    questions: [
      {
        vi: 'Anh/Chị hiểu rõ môn học hơn và thấy hứng thú với các bài tập/thực hành ví dụ trong quá trình học.',
        en: 'You have a better understanding of the course and are interested in the exercises and practice examples during the learning process.',
      },
      {
        vi: 'Giảng viên có hướng dẫn sinh viên cách học/cách tự nghiên cứu chuyên sâu môn học.',
        en: 'The lecturer provides guidance to students on how to learn and self-study the course in-depth.',
      },
      {
        vi: 'Giảng viên trình bày rõ ràng các hình thức kiểm tra và đánh giá môn học cho sinh viên.',
        en: 'The lecturer clearly explains the test and assessment formats for students.',
      },
      {
        vi: 'Nội dung/cách thức đánh giá quá trình môn học và đề thi phù hợp với nội dung giảng dạy (hoặc kỹ năng đối với các môn thực hành) do giảng viên truyền đạt.',
        en: 'The content and methods used for assessing the course process and the final exam align with the teaching content (or practical skills for hands-on courses) provided by the lecturer.',
      },
      {
        vi: 'Nội dung môn học (lý thuyết, thực hành, bài tập, thảo luận,...) do Giảng viên truyền đạt có sự liên hệ thực tiễn với ngành/chuyên ngành học của Anh/Chị.',
        en: 'The course content (theory, practice, exercises, discussions, etc.) presented by the lecturer is directly relevant to your field or major.',
      },
    ],
  },
  {
    roman: 'VI',
    label: {
      vi: 'MỨC ĐỘ HÀI LÒNG CHUNG',
      en: 'OVERALL SATISFACTION LEVEL',
    },
    questions: [
      {
        vi: 'Mức độ hài lòng chung của Anh/Chị về giảng viên của môn học này.',
        en: 'Your overall satisfaction level with the lecturer of this course.',
      },
    ],
  },
];
const TOTAL_QUESTIONS = SURVEY_DATA.reduce((s, x) => s + x.questions.length, 0);

const _manifest = chrome.runtime.getManifest();
const APP_INFO = {
  name: _manifest.name || 'TDTU Survey Auto-Bot',
  version: _manifest.version || '1.0',
  github: _manifest.homepage_url || 'https://github.com/',
};

const I18N = {
  vi: {
    listTitle: 'DANH SÁCH MÔN HỌC CẦN ĐÁNH GIÁ',
    settingsTitle: 'CÀI ĐẶT',
    emptyDefault: 'THÔNG TIN CÁC MÔN HỌC CẦN ĐÁNH GIÁ',
    emptyNoSubjects: 'KHÔNG CÓ MÔN NÀO CHƯA ĐÁNH GIÁ',
    bulkRateLabel: 'ĐÁNH GIÁ TOÀN BỘ',
    setAllLabel: 'ĐẶT TẤT CẢ',
    setAllHint: `Áp dụng cùng mức cho cả ${TOTAL_QUESTIONS} câu`,
    customizeOpen: 'TÙY CHỈNH TỪNG HẠNG MỤC',
    customizeClose: 'ẨN TÙY CHỈNH',
    btnScan: 'QUÉT DỮ LIỆU',
    btnEvaluate: 'ĐÁNH GIÁ',
    btnSave: 'LƯU',
    btnSubmit: 'ĐÁNH GIÁ MÔN NÀY',
    btnStop: 'DỪNG TIẾN TRÌNH',
    btnDone: 'HOÀN TẤT',
    runningTitle: 'ĐANG ĐÁNH GIÁ',
    runningMsg: 'Bot đang xử lý ở tab khảo sát…',
    completedTitle: 'HOÀN TẤT',
    completedMsg: (n, total) => `Đã đánh giá ${n}/${total} môn`,
    aboutTitle: 'VỀ ỨNG DỤNG',
    appName: 'Tên',
    appVer: 'Phiên bản',
    aboutGithub: 'GitHub',
    githubText: 'Mở repository',
    themeTitle: 'GIAO DIỆN',
    themeDark: 'TỐI',
    themeLight: 'SÁNG',
    langTitle: 'NGÔN NGỮ',
    statusSaved: 'Đã lưu mức đánh giá',
    statusOpenSurvey: 'Hãy mở trang khảo sát TDTU trước!',
    statusReloadPage: 'Lỗi: hãy F5 lại trang để kết nối.',
    questionCount: (n) => `${n} câu`,
    backTitle: 'Quay lại',
    closeTitle: 'Đóng',
    settingsBtnTitle: 'Cài đặt',
  },
  en: {
    listTitle: 'COURSES TO EVALUATE',
    settingsTitle: 'SETTINGS',
    emptyDefault: 'COURSE LIST WILL APPEAR HERE',
    emptyNoSubjects: 'ALL COURSES EVALUATED',
    bulkRateLabel: 'RATE ALL COURSES',
    setAllLabel: 'SET ALL',
    setAllHint: `Apply same rating to all ${TOTAL_QUESTIONS} questions`,
    customizeOpen: 'CUSTOMIZE EACH ITEM',
    customizeClose: 'HIDE CUSTOMIZE',
    btnScan: 'SCAN DATA',
    btnEvaluate: 'EVALUATE',
    btnSave: 'SAVE',
    btnSubmit: 'EVALUATE THIS COURSE',
    btnStop: 'STOP',
    btnDone: 'DONE',
    runningTitle: 'EVALUATING',
    runningMsg: 'Bot is processing on the survey tab…',
    completedTitle: 'COMPLETED',
    completedMsg: (n, total) => `Evaluated ${n}/${total} courses`,
    aboutTitle: 'ABOUT',
    appName: 'Name',
    appVer: 'Version',
    aboutGithub: 'GitHub',
    githubText: 'Open repository',
    themeTitle: 'THEME',
    themeDark: 'DARK',
    themeLight: 'LIGHT',
    langTitle: 'LANGUAGE',
    statusSaved: 'Rating saved',
    statusOpenSurvey: 'Please open the TDTU survey page first!',
    statusReloadPage: 'Error: please refresh the page.',
    questionCount: (n) => `${n} questions`,
    backTitle: 'Back',
    closeTitle: 'Close',
    settingsBtnTitle: 'Settings',
  },
};

let subjects = [];
let currentSubjectIdx = null;
let currentRatings = [];
let bulkRating = 6;
let customizeOpen = false;
let lang = 'vi';
let modeBeforeSettings = 'list-empty';
let currentMode = 'list-empty';
const expandedQuestions = new Set();

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const subjectList = $('subjectList');
const detailBody = $('detailBody');
const viewList = $('viewList');
const viewDetail = $('viewDetail');
const viewSettings = $('viewSettings');
const titleText = $('titleText');
const statusEl = $('status');
const btnBack = $('btnBack');
const btnClose = $('btnClose');
const btnSettings = $('btnSettings');
const btnScan = $('btnScan');
const btnBulkStart = $('btnBulkStart');
const btnSave = $('btnSave');
const btnSubmit = $('btnSubmit');
const btnStop = $('btnStop');
const btnDone = $('btnDone');
const listActions = $('listActions');
const detailActions = $('detailActions');
const rateRow = $('rateRow');
const rateGroup = $('rateGroup');
const rateLabel = $('rateLabel');
const actionsPanel = document.querySelector('.actions-panel');

const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
const CHEV_DOWN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

const t = (key) => I18N[lang][key];

function setError(text) {
  statusEl.textContent = text || '';
  statusEl.className = text ? 'error' : '';
}
function setStatus(text, type = '') {
  statusEl.textContent = text || '';
  statusEl.className = text ? type : '';
}
function clearStatus() { setStatus(''); }

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// ─── i18n: cập nhật toàn bộ text UI ──────────────────────
function applyLang() {
  document.documentElement.lang = lang;
  btnScan.textContent = t('btnScan');
  btnBulkStart.textContent = t('btnEvaluate');
  btnSave.textContent = t('btnSave');
  btnSubmit.textContent = t('btnSubmit');
  btnStop.textContent = t('btnStop');
  btnDone.textContent = t('btnDone');
  rateLabel.textContent = t('bulkRateLabel');
  btnBack.title = t('backTitle');
  btnClose.title = t('closeTitle');
  btnSettings.title = t('settingsBtnTitle');
  // re-render whatever view is showing
  if (currentMode === 'detail') renderDetail();
  else if (currentMode === 'settings') renderSettings();
  else if (currentMode === 'running') renderFlow('running');
  else if (currentMode === 'completed') renderFlow('completed');
  else if (currentMode === 'list-empty' || subjects.length === 0) {
    const txt = subjects.length === 0 && currentMode !== 'list-empty'
      ? t('emptyNoSubjects')
      : t('emptyDefault');
    renderEmpty(txt);
  }
  updateTitle();
}

function updateTitle() {
  if (currentMode === 'detail' && currentSubjectIdx !== null) {
    const sub = subjects[currentSubjectIdx];
    titleText.textContent = sub.name;
    titleText.title = sub.name;
  } else if (currentMode === 'settings') {
    titleText.textContent = t('settingsTitle');
    titleText.removeAttribute('title');
  } else if (currentMode === 'running') {
    titleText.textContent = t('runningTitle');
    titleText.removeAttribute('title');
  } else if (currentMode === 'completed') {
    titleText.textContent = t('completedTitle');
    titleText.removeAttribute('title');
  } else {
    titleText.textContent = t('listTitle');
    titleText.removeAttribute('title');
  }
}

// ─── State machine ───────────────────────────────────────
function setMode(mode) {
  currentMode = mode;
  const isDetail = mode === 'detail';
  const isSettings = mode === 'settings';
  const isRunning = mode === 'running';
  const isCompleted = mode === 'completed';
  const isFlow = isRunning || isCompleted;
  const isList = mode === 'list-ready';

  viewList.classList.toggle('hidden', isDetail || isSettings);
  viewDetail.classList.toggle('hidden', !isDetail);
  viewSettings.classList.toggle('hidden', !isSettings);

  document.body.classList.toggle('expanded', isDetail && customizeOpen);
  document.body.classList.toggle('detail-mini', isDetail && !customizeOpen);
  document.body.classList.toggle('has-list', isList || isSettings);
  document.body.classList.toggle('flow-state', isFlow);

  updateTitle();

  // Visibility per state
  actionsPanel.classList.toggle('hidden', isSettings);
  listActions.classList.toggle('hidden', isDetail || isSettings || isFlow);
  rateRow.classList.toggle('hidden', mode !== 'list-ready');
  btnBulkStart.classList.toggle('hidden', mode !== 'list-ready');
  detailActions.classList.toggle('hidden', !isDetail);
  btnStop.classList.toggle('hidden', !isRunning);
  btnDone.classList.toggle('hidden', !isCompleted);
}

// ─── Empty / list render ─────────────────────────────────
function renderEmpty(text) {
  subjectList.classList.remove('has-items');
  subjectList.innerHTML = `<div class="empty">${escapeHtml(text || t('emptyDefault'))}</div>`;
}

let _completedCounts = { done: 0, total: 0 };

function renderFlow(kind) {
  subjectList.classList.remove('has-items');
  if (kind === 'running') {
    subjectList.innerHTML = `
      <div class="flow-stage">
        <div class="flow-icon running"></div>
        <div class="flow-title">${escapeHtml(t('runningTitle'))}</div>
        <div class="flow-msg">${escapeHtml(t('runningMsg'))}</div>
      </div>`;
  } else if (kind === 'completed') {
    const { done, total } = _completedCounts;
    const msg = t('completedMsg')(done, total);
    subjectList.innerHTML = `
      <div class="flow-stage">
        <div class="flow-icon success">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6 9 17l-5-5"/>
          </svg>
        </div>
        <div class="flow-title">${escapeHtml(t('completedTitle'))}</div>
        <div class="flow-msg"><span class="accent">${escapeHtml(String(done))}</span> / ${escapeHtml(String(total))} — ${escapeHtml(msg)}</div>
      </div>`;
  }
}

function renderSubjects() {
  if (subjects.length === 0) {
    renderEmpty(t('emptyNoSubjects'));
    return;
  }

  subjectList.classList.add('has-items');
  subjectList.innerHTML = subjects.map((sub, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const subG = sub.subGroup ? escapeHtml(sub.subGroup) : '—';
    return `
      <button type="button" class="card" style="animation-delay:${idx * 28}ms" data-index="${idx}">
        <span class="card-num">${num}</span>
        <div class="card-info">
          <div class="card-name">${escapeHtml(sub.name)}</div>
          <div class="card-teacher"><span class="teacher-key">GV:</span> ${escapeHtml(sub.teacher)}</div>
          <div class="card-meta">
            <span><span class="meta-key">MH</span>${escapeHtml(sub.id)}</span>
            <span class="sep"></span>
            <span><span class="meta-key">Nhóm</span>${escapeHtml(sub.group)}</span>
            <span class="sep"></span>
            <span><span class="meta-key">Tổ</span>${subG}</span>
          </div>
        </div>
        <span class="card-arrow">${ARROW_SVG}</span>
      </button>`;
  }).join('');

  subjectList.querySelectorAll('.card').forEach(card => {
    const idx = +card.getAttribute('data-index');
    card.addEventListener('click', () => openDetail(idx));
  });
}

// ─── Detail render ───────────────────────────────────────
function rateGroupHtml(qIdx, selected) {
  return `<div class="rate-group" data-q="${qIdx}">
    ${[1, 2, 3, 4, 5, 6].map(v =>
      `<button type="button" class="rate-btn ${v === selected ? 'active' : ''}" data-val="${v}">${v}</button>`
    ).join('')}
  </div>`;
}

function syncSetAllActive() {
  const setAllGroup = document.getElementById('setAllGroup');
  if (!setAllGroup) return;
  const allSame = currentRatings.length === TOTAL_QUESTIONS &&
    currentRatings.every(r => r === currentRatings[0]);
  setAllGroup.querySelectorAll('.rate-btn').forEach(b => {
    b.classList.toggle('active', allSame && +b.dataset.val === currentRatings[0]);
  });
}

function renderDetail() {
  let qIdx = 0;
  let sectionsHtml = '';
  SURVEY_DATA.forEach(sec => {
    sectionsHtml += `<div class="detail-section">
      <div class="section-title">
        <span class="roman">${sec.roman}.</span>
        <span class="label">${escapeHtml(sec.label[lang])}</span>
        <span class="count">${escapeHtml(t('questionCount')(sec.questions.length))}</span>
      </div>`;
    sec.questions.forEach((q, i) => {
      const localQIdx = qIdx;
      const expanded = expandedQuestions.has(localQIdx);
      sectionsHtml += `
        <div class="q-row" data-q="${localQIdx}">
          <span class="q-label">${i + 1}</span>
          ${rateGroupHtml(localQIdx, currentRatings[localQIdx])}
          <button type="button" class="q-toggle ${expanded ? 'open' : ''}" data-q-toggle="${localQIdx}">${CHEV_DOWN_SVG}</button>
        </div>
        <div class="q-text ${expanded ? '' : 'hidden'}" data-q-text="${localQIdx}">
          ${escapeHtml(q[lang])}
        </div>`;
      qIdx++;
    });
    sectionsHtml += `</div>`;
  });

  detailBody.innerHTML = `
    <!-- Set-all card (prominent) -->
    <div class="setall-card">
      <div class="setall-head">
        <span class="setall-title">${escapeHtml(t('setAllLabel'))}</span>
        <span class="setall-hint">${escapeHtml(t('setAllHint'))}</span>
      </div>
      <div class="rate-group setall-group" id="setAllGroup">
        ${[1, 2, 3, 4, 5, 6].map(v =>
          `<button type="button" class="rate-btn" data-val="${v}">${v}</button>`
        ).join('')}
      </div>
    </div>

    <!-- Customize toggle -->
    <button type="button" class="customize-toggle ${customizeOpen ? 'open' : ''}" id="customizeToggle">
      <span>${escapeHtml(customizeOpen ? t('customizeClose') : t('customizeOpen'))}</span>
      <span class="chev">${CHEV_DOWN_SVG}</span>
    </button>

    <!-- Sections (collapsible) -->
    <div class="detail-sections ${customizeOpen ? '' : 'hidden'}">
      ${sectionsHtml}
    </div>
  `;

  // Set-all group click
  const setAllGroup = document.getElementById('setAllGroup');
  setAllGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.rate-btn');
    if (!btn) return;
    const val = +btn.dataset.val;
    currentRatings = Array(TOTAL_QUESTIONS).fill(val);
    renderDetail();
  });

  // Customize toggle
  document.getElementById('customizeToggle').addEventListener('click', () => {
    customizeOpen = !customizeOpen;
    document.body.classList.toggle('expanded', customizeOpen);
    document.body.classList.toggle('detail-mini', !customizeOpen);
    renderDetail();
  });

  // Per-question rate group
  detailBody.querySelectorAll('.rate-group[data-q]').forEach(group => {
    const qIdx = +group.getAttribute('data-q');
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.rate-btn');
      if (!btn) return;
      group.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRatings[qIdx] = +btn.dataset.val;
      syncSetAllActive();
    });
  });

  // Per-question expand toggle
  detailBody.querySelectorAll('[data-q-toggle]').forEach(toggle => {
    const qIdx = +toggle.getAttribute('data-q-toggle');
    toggle.addEventListener('click', () => {
      const textEl = detailBody.querySelector(`[data-q-text="${qIdx}"]`);
      if (expandedQuestions.has(qIdx)) {
        expandedQuestions.delete(qIdx);
        toggle.classList.remove('open');
        textEl.classList.add('hidden');
      } else {
        expandedQuestions.add(qIdx);
        toggle.classList.add('open');
        textEl.classList.remove('hidden');
      }
    });
  });

  syncSetAllActive();
}

// ─── Settings render ─────────────────────────────────────
function renderSettings() {
  const theme = root.dataset.theme === 'light' ? 'light' : 'dark';
  viewSettings.innerHTML = `
    <div class="settings-container">
      <div class="settings-section">
        <div class="settings-title">${escapeHtml(t('aboutTitle'))}</div>
        <div class="settings-row">
          <span class="settings-key">${escapeHtml(t('appName'))}</span>
          <span class="settings-val">${escapeHtml(APP_INFO.name)}</span>
        </div>
        <div class="settings-row">
          <span class="settings-key">${escapeHtml(t('appVer'))}</span>
          <span class="settings-val mono">v${escapeHtml(APP_INFO.version)}</span>
        </div>
        <div class="settings-row">
          <span class="settings-key">${escapeHtml(t('aboutGithub'))}</span>
          <a class="settings-val link" href="${escapeHtml(APP_INFO.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('githubText'))}</a>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-title">${escapeHtml(t('themeTitle'))}</div>
        <div class="settings-toggle-group" id="themeToggleGroup">
          <button class="settings-toggle-btn ${theme === 'dark' ? 'active' : ''}" data-theme="dark">${escapeHtml(t('themeDark'))}</button>
          <button class="settings-toggle-btn ${theme === 'light' ? 'active' : ''}" data-theme="light">${escapeHtml(t('themeLight'))}</button>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-title">${escapeHtml(t('langTitle'))}</div>
        <div class="settings-toggle-group" id="langToggleGroup">
          <button class="settings-toggle-btn ${lang === 'vi' ? 'active' : ''}" data-lang="vi">VIE</button>
          <button class="settings-toggle-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">ENG</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('themeToggleGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme]');
    if (!btn) return;
    applyTheme(btn.dataset.theme);
    renderSettings();
  });

  document.getElementById('langToggleGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn) return;
    lang = btn.dataset.lang;
    chrome.storage.local.set({ lang });
    applyLang();
  });
}

// ─── Navigation ──────────────────────────────────────────
function openDetail(idx) {
  const sub = subjects[idx];
  if (!sub) return;
  currentSubjectIdx = idx;
  currentRatings = Array.isArray(sub.ratings) && sub.ratings.length === TOTAL_QUESTIONS
    ? [...sub.ratings]
    : Array(TOTAL_QUESTIONS).fill(6);
  customizeOpen = false;
  expandedQuestions.clear();
  clearStatus();
  setMode('detail');
  renderDetail();
  detailBody.scrollTop = 0;
}

function backToList() {
  currentSubjectIdx = null;
  clearStatus();
  setMode(subjects.length > 0 ? 'list-ready' : 'list-empty');
  if (subjects.length === 0) renderEmpty(t('emptyDefault'));
}

function openSettings() {
  modeBeforeSettings = currentMode;
  clearStatus();
  setMode('settings');
  renderSettings();
}

function leaveSettings() {
  const target = modeBeforeSettings;
  if (target === 'detail' && currentSubjectIdx !== null) {
    setMode('detail');
    renderDetail();
  } else if (target === 'running') {
    setMode('running');
  } else {
    setMode(subjects.length > 0 ? 'list-ready' : 'list-empty');
  }
}

// ─── Header buttons ──────────────────────────────────────
btnBack.addEventListener('click', () => {
  if (currentMode === 'detail') backToList();
  else if (currentMode === 'settings') leaveSettings();
});
btnClose.addEventListener('click', () => window.close());
btnSettings.addEventListener('click', () => {
  if (currentMode === 'settings') leaveSettings();
  else openSettings();
});

// ─── Theme ───────────────────────────────────────────────
function applyTheme(theme) {
  root.dataset.theme = theme;
  chrome.storage.local.set({ theme });
}

// ─── Bulk rate (list view) ───────────────────────────────
rateGroup.addEventListener('click', (e) => {
  const btn = e.target.closest('.rate-btn');
  if (!btn) return;
  rateGroup.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  bulkRating = +btn.dataset.val;
});

// Dọn key rác từ version cũ
chrome.storage.local.remove(['custom_feedback', 'leave_empty', 'current_rating']);

// ─── Init ────────────────────────────────────────────────
chrome.storage.local.get(
  ['theme', 'lang', 'is_running', 'is_completed', 'completed_count', 'total_count'],
  (data) => {
    root.dataset.theme = data.theme === 'light' ? 'light' : 'dark';
    lang = data.lang === 'en' ? 'en' : 'vi';
    applyLang();

    if (data.is_running) {
      setMode('running');
      renderFlow('running');
    } else if (data.is_completed) {
      _completedCounts = {
        done: Number.isFinite(data.completed_count) ? data.completed_count : 0,
        total: Number.isFinite(data.total_count) ? data.total_count : 0,
      };
      setMode('completed');
      renderFlow('completed');
    } else {
      setMode('list-empty');
    }
  }
);

// ─── Live update khi background bot đổi state ────────────
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  const transitionKeys = ['is_running', 'is_completed'];
  if (!transitionKeys.some((k) => k in changes)) return;
  // Đừng đè lên detail/settings nếu user đang ở đó
  if (currentMode === 'detail' || currentMode === 'settings') return;
  chrome.storage.local.get(
    ['is_running', 'is_completed', 'completed_count', 'total_count'],
    (data) => {
      if (data.is_running) {
        setMode('running');
        renderFlow('running');
      } else if (data.is_completed) {
        _completedCounts = {
          done: Number.isFinite(data.completed_count) ? data.completed_count : 0,
          total: Number.isFinite(data.total_count) ? data.total_count : 0,
        };
        setMode('completed');
        renderFlow('completed');
      }
    }
  );
});

// ─── Scan ────────────────────────────────────────────────
btnScan.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url || !tab.url.includes('teaching-quality-survey.tdtu.edu.vn')) {
    setError(t('statusOpenSurvey'));
    return;
  }

  clearStatus();
  btnScan.disabled = true;

  chrome.tabs.sendMessage(tab.id, { action: 'GET_SUBJECTS' }, (response) => {
    btnScan.disabled = false;

    if (chrome.runtime.lastError) {
      setError(t('statusReloadPage'));
      return;
    }

    if (response && response.subjects && response.subjects.length > 0) {
      subjects = response.subjects;
      renderSubjects();
      setMode('list-ready');
    } else {
      subjects = [];
      renderSubjects();
      setMode('list-empty');
    }
  });
});

// ─── Submit (1 môn theo per-question ratings) ────────────
btnSubmit.addEventListener('click', () => {
  if (currentSubjectIdx === null) return;
  const sub = subjects[currentSubjectIdx];
  const queue = [{ ...sub, ratings: [...currentRatings] }];
  startQueue(queue);
});

// ─── Save (chỉ lưu vào memory, quay về list) ─────────────
btnSave.addEventListener('click', () => {
  if (currentSubjectIdx === null) return;
  subjects[currentSubjectIdx].ratings = [...currentRatings];
  setStatus(t('statusSaved'), 'success');
  backToList();
});

// ─── Bulk start (toàn bộ môn cùng 1 mức) ─────────────────
btnBulkStart.addEventListener('click', () => {
  if (subjects.length === 0) return;
  const queue = subjects.map(s => ({
    ...s,
    ratings: Array.isArray(s.ratings) && s.ratings.length === TOTAL_QUESTIONS
      ? s.ratings
      : Array(TOTAL_QUESTIONS).fill(bulkRating),
  }));
  startQueue(queue);
});

// ─── Helper: gửi queue xuống content.js ──────────────────
async function startQueue(queue) {
  await chrome.storage.local.set({
    survey_queue: queue,
    is_running: true,
    is_completed: false,
  });
  await chrome.storage.local.remove(['completed_count', 'total_count']);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: 'START_QUEUE' });
  setMode('running');
  renderFlow('running');
  setTimeout(() => window.close(), 600);
}

// ─── Stop ────────────────────────────────────────────────
btnStop.addEventListener('click', () => {
  chrome.storage.local.set({ is_running: false, is_completed: false });
  chrome.storage.local.remove(['survey_queue', 'current_ratings', 'completed_count', 'total_count']);
  subjects = [];
  setMode('list-empty');
  renderEmpty(t('emptyDefault'));
});

// ─── Done (sau khi hoàn tất) ─────────────────────────────
btnDone.addEventListener('click', () => {
  chrome.storage.local.set({ is_running: false, is_completed: false });
  chrome.storage.local.remove(['survey_queue', 'current_ratings', 'completed_count', 'total_count']);
  subjects = [];
  _completedCounts = { done: 0, total: 0 };
  clearStatus();
  setMode('list-empty');
  renderEmpty(t('emptyDefault'));
});
