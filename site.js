'use strict';

const rolePicker = document.querySelector('#role-picker');
const roleButtons = [...rolePicker.querySelectorAll('[data-role-filter]')];
const roleCards = [...document.querySelectorAll('[data-role]')];

function showRole(role) {
  for (const button of roleButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.roleFilter === role));
  }
  for (const card of roleCards) {
    card.hidden = role !== 'all' && card.dataset.role !== role;
  }
}

for (const button of roleButtons) {
  button.addEventListener('click', () => showRole(button.dataset.roleFilter));
}
rolePicker.hidden = false;

const workPicker = document.querySelector('#work-picker');
const workOptions = [...workPicker.querySelectorAll('input[type="checkbox"]')];
const stageOptions = [...workPicker.querySelectorAll('input[name="stage"]')];
const stageContent = [...document.querySelectorAll('#library [data-stage-content]')];
const selectAll = workPicker.querySelector('[data-select-work="all"]');
const clearSelection = workPicker.querySelector('[data-select-work="none"]');
const workContent = [...document.querySelectorAll('[data-work-content]')].map(element => ({
  element,
  work: workTypes(element.dataset.workContent),
}));
const checks = [...document.querySelectorAll('#library input[type="checkbox"]')];
const scope = document.querySelector('#check-scope');
const status = document.querySelector('#check-status');
const progress = document.querySelector('#check-progress');
const resetButton = document.querySelector('#reset-checks');
const copyButton = document.querySelector('#copy-selection');
const shareFeedback = document.querySelector('#share-feedback');
const shareField = document.querySelector('#share-url');
const shareBase = document.querySelector('link[rel="canonical"]').href;
const resultsTitle = document.querySelector('#checklist');
const workDate = document.querySelector('#work-date');
const schedule = document.querySelector('#schedule');
const scheduleActions = document.querySelector('#schedule-actions');
const milestoneDates = [...schedule.querySelectorAll('[data-date-offset]')];
const dateLabel = document.querySelector('#schedule-date');
const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  weekday: 'short',
  timeZone: 'UTC',
});

function workTypes(value) {
  return value.split(' ').filter(Boolean);
}

function showSelection() {
  const stage = stageOptions.find(input => input.checked);
  const options = workOptions.filter(input => input.checked);
  const selected = new Set(options.map(input => input.value));
  for (const { element, work } of workContent) {
    element.hidden = !work.some(type => selected.has(type));
  }
  for (const element of stageContent) {
    element.hidden = stage.value !== 'all' && !workTypes(element.dataset.stageContent).includes(stage.value);
  }
  document.body.toggleAttribute('data-stage-filtered', stage.value !== 'all');
  const names = options.map(input => input.labels[0].textContent.trim());
  const workScope = selected.size === workOptions.length ? '공통 + 전체 공종' : ['공통', ...names].join(' · ');
  scope.textContent = `${stage.labels[0].textContent.trim()} / ${workScope}`;
  shareField.hidden = true;
  shareFeedback.textContent = '';
  updateChecklist();
}

function showScheduleDates() {
  const date = workDate.valueAsDate;
  dateLabel.textContent = date ? `작업예정일 ${dateFormatter.format(date)}` : '';
  for (const time of milestoneDates) {
    time.hidden = !date;
    if (!date) continue;
    const milestone = new Date(date.getTime());
    milestone.setUTCDate(date.getUTCDate() + Number(time.dataset.dateOffset));
    time.dateTime = milestone.toISOString().slice(0, 10);
    time.textContent = dateFormatter.format(milestone);
  }
}

function restoreSelection() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('stage') && !params.has('work') && !params.has('date')) return false;
  const stage = stageOptions.find(input => input.value === params.get('stage'));
  (stage ?? stageOptions[0]).checked = true;
  const selectedWork = new Set(params.getAll('work'));
  for (const input of workOptions) input.checked = selectedWork.has(input.value);
  const date = params.get('date') ?? '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) workDate.value = date;
  return true;
}

function selectionLink() {
  const url = new URL(shareBase);
  url.searchParams.set('stage', stageOptions.find(input => input.checked).value);
  for (const input of workOptions) {
    if (input.checked) url.searchParams.append('work', input.value);
  }
  if (workDate.valueAsDate && /^\d{4}-\d{2}-\d{2}$/.test(workDate.value)) url.searchParams.set('date', workDate.value);
  url.hash = resultsTitle.id;
  return url.href;
}

copyButton.addEventListener('click', async () => {
  const link = selectionLink();
  try {
    await navigator.clipboard.writeText(link);
    shareField.hidden = true;
    shareFeedback.textContent = link === selectionLink()
      ? '공유 링크를 복사했습니다.'
      : '이전 선택이 복사되었습니다. 현재 선택을 공유하려면 다시 복사하세요.';
  } catch {
    if (link !== selectionLink()) return;
    shareField.value = link;
    shareField.hidden = false;
    shareFeedback.textContent = '아래 링크를 직접 복사하세요.';
    shareField.focus();
    shareField.select();
  }
});

function updateChecklist() {
  const visible = checks.filter(input => !input.closest('[hidden]'));
  const total = visible.length;
  const checked = visible.filter(input => input.checked).length;
  status.textContent = `${checked} / ${total} 확인`;
  progress.max = total;
  progress.value = checked;
  resetButton.disabled = !checks.some(input => input.checked);
}

function selectAllWork(checked) {
  for (const input of workOptions) input.checked = checked;
  showSelection();
}
selectAll.addEventListener('click', () => selectAllWork(true));
clearSelection.addEventListener('click', () => selectAllWork(false));
for (const input of [...workOptions, ...stageOptions]) input.addEventListener('change', showSelection);
for (const button of scheduleActions.querySelectorAll('[data-schedule-open]')) {
  button.addEventListener('click', () => {
    for (const detail of schedule.querySelectorAll('details')) {
      if (!detail.closest('[hidden]')) detail.open = button.dataset.scheduleOpen === 'true';
    }
  });
}
workDate.addEventListener('input', () => {
  showScheduleDates();
  shareField.hidden = true;
  shareFeedback.textContent = '';
});
for (const input of checks) input.addEventListener('change', updateChecklist);
resetButton.addEventListener('click', () => {
  for (const input of checks) input.checked = false;
  updateChecklist();
});
document.querySelector('#print-site').addEventListener('click', () => window.print());

let openedForPrint = [];
window.addEventListener('beforeprint', () => {
  if (openedForPrint.length) return;
  openedForPrint = [...document.querySelectorAll('details:not([open])')].filter(detail => !detail.closest('[hidden]'));
  for (const detail of openedForPrint) detail.open = true;
});
window.addEventListener('afterprint', () => {
  for (const detail of openedForPrint) detail.open = false;
  openedForPrint = [];
});

function openLinkedSection() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  const related = target.closest('[data-work-content]');
  const phase = target.closest('[data-stage-content]');
  let reveal = false;
  if (related?.hidden) {
    const work = workTypes(related.dataset.workContent);
    for (const input of workOptions) {
      if (work.includes(input.value)) input.checked = true;
    }
    reveal = true;
  }
  if (phase?.hidden) {
    const input = stageOptions.find(option => workTypes(phase.dataset.stageContent).includes(option.value));
    input.checked = true;
    reveal = true;
  }
  if (reveal) {
    showSelection();
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', openLinkedSection);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link?.dataset.pickStage && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    stageOptions.find(input => input.value === link.dataset.pickStage).checked = true;
    showSelection();
    if (window.location.hash !== '#work-picker') window.location.hash = 'work-picker';
    document.querySelector('#work-picker-title').focus({ preventScroll: true });
    workPicker.scrollIntoView({ block: 'start' });
    return;
  }
  if (link && link.hash === window.location.hash) openLinkedSection();
});
workPicker.hidden = false;
document.querySelector('#check-controls').hidden = false;
document.querySelector('#check-actions').hidden = false;
scheduleActions.hidden = false;
const restored = restoreSelection();
showScheduleDates();
showSelection();
openLinkedSection();
if (restored && window.location.hash === '#checklist') {
  requestAnimationFrame(() => resultsTitle.scrollIntoView({ block: 'start', behavior: 'instant' }));
}
