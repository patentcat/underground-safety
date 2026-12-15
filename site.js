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
const allWork = workOptions.map(input => input.value);
const presets = [...workPicker.querySelectorAll('[data-work-preset]')].map(button => ({
  button,
  work: button.dataset.workPreset === 'all' ? allWork : workTypes(button.dataset.workPreset),
}));
const workContent = [...document.querySelectorAll('[data-work-content]')].map(element => ({
  element,
  work: workTypes(element.dataset.workContent),
}));
const rows = [...document.querySelectorAll('[data-work]')].map(element => ({
  element,
  input: element.querySelector('input'),
  work: element.dataset.work,
}));
const scope = document.querySelector('#check-scope');
const status = document.querySelector('#check-status');
const progress = document.querySelector('#check-progress');
const resetButton = document.querySelector('#reset-checks');

function workTypes(value) {
  return value.split(' ').filter(Boolean);
}

function selectedWork() {
  return new Set(workOptions.filter(input => input.checked).map(input => input.value));
}

function showWorkSelection() {
  const selected = selectedWork();
  for (const { button, work } of presets) {
    const matches = work.length === selected.size && work.every(type => selected.has(type));
    button.setAttribute('aria-pressed', String(matches));
  }
  for (const { element, work } of workContent) {
    element.hidden = !work.some(type => selected.has(type));
  }
  const names = workOptions.filter(input => input.checked).map(input => input.labels[0].textContent.trim());
  scope.textContent = selected.size === allWork.length ? '공통 + 전체 공종' : ['공통', ...names].join(' · ');
  updateChecklist();
}

function updateChecklist() {
  const selected = selectedWork();
  let total = 0;
  let checked = 0;
  for (const { element, input, work } of rows) {
    element.hidden = work !== 'common' && !selected.has(work);
    if (!element.hidden) {
      total += 1;
      checked += Number(input.checked);
    }
  }
  status.textContent = `${checked} / ${total} 확인`;
  progress.max = total;
  progress.value = checked;
  resetButton.disabled = !rows.some(row => row.input.checked);
}

for (const { button, work } of presets) {
  button.addEventListener('click', () => {
    for (const input of workOptions) input.checked = work.includes(input.value);
    showWorkSelection();
  });
}
for (const input of workOptions) input.addEventListener('change', showWorkSelection);
for (const { input } of rows) input.addEventListener('change', updateChecklist);
resetButton.addEventListener('click', () => {
  for (const { input } of rows) input.checked = false;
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
