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

const filters = [...document.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('[data-work]')].map(element => ({
  element,
  input: element.querySelector('input'),
  work: element.dataset.work,
}));
const status = document.querySelector('#check-status');
const progress = document.querySelector('#check-progress');
const resetButton = document.querySelector('#reset-checks');

function updateChecklist() {
  const active = new Set(['common', ...filters.filter(input => input.checked).map(input => input.dataset.filter)]);
  let total = 0;
  let checked = 0;
  for (const { element, input, work } of rows) {
    element.hidden = !active.has(work);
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

for (const input of [...filters, ...rows.map(row => row.input)]) {
  input.addEventListener('change', updateChecklist);
}
resetButton.addEventListener('click', () => {
  for (const { input } of rows) input.checked = false;
  updateChecklist();
});
document.querySelector('#print-site').addEventListener('click', () => window.print());

function openLinkedDetail() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', openLinkedDetail);
openLinkedDetail();
document.querySelector('#check-controls').hidden = false;
document.querySelector('#check-actions').hidden = false;
updateChecklist();
