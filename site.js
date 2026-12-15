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
const selectAll = workPicker.querySelector('[data-select-work="all"]');
const clearSelection = workPicker.querySelector('[data-select-work="none"]');
const workContent = [...document.querySelectorAll('[data-work-content]')].map(element => ({
  element,
  work: workTypes(element.dataset.workContent),
}));
const checks = [...document.querySelectorAll('#check-items input[type="checkbox"]')];
const scope = document.querySelector('#check-scope');
const status = document.querySelector('#check-status');
const progress = document.querySelector('#check-progress');
const resetButton = document.querySelector('#reset-checks');

function workTypes(value) {
  return value.split(' ').filter(Boolean);
}

function showWorkSelection() {
  const options = workOptions.filter(input => input.checked);
  const selected = new Set(options.map(input => input.value));
  for (const { element, work } of workContent) {
    element.hidden = !work.some(type => selected.has(type));
  }
  const names = options.map(input => input.labels[0].textContent.trim());
  scope.textContent = selected.size === workOptions.length ? '공통 + 전체 공종' : ['공통', ...names].join(' · ');
  updateChecklist();
}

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
  showWorkSelection();
}
selectAll.addEventListener('click', () => selectAllWork(true));
clearSelection.addEventListener('click', () => selectAllWork(false));
for (const input of workOptions) input.addEventListener('change', showWorkSelection);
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
  if (related?.hidden) {
    const work = workTypes(related.dataset.workContent);
    for (const input of workOptions) {
      if (work.includes(input.value)) input.checked = true;
    }
    showWorkSelection();
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', openLinkedSection);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === window.location.hash) openLinkedSection();
});
workPicker.hidden = false;
document.querySelector('#check-controls').hidden = false;
document.querySelector('#check-actions').hidden = false;
showWorkSelection();
openLinkedSection();
