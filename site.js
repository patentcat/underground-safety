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
// A row applies only when every listed work type is selected.
// The five actions follow planning, start, monitoring, restart and close.
const combinations = [
  ['lift pull space', '인양 + 포설 + 밀폐', '드럼 안착부터 풀링까지', '안착·퇴거 신호가 하나라도 없으면 구동 금지',
    '드럼 안착 → 인양구 해체·장비 이격 → 내부 준비 → 전원 퇴거 → 풀링 순서와 단계별 확인자를 계획도에 적습니다.',
    '인양 신호수는 안착·인양 종료를, 감시인은 내부 인원 0명을 각각 확인합니다. 작업지휘자가 두 확인을 받은 뒤 구동을 지시합니다.',
    '인양과 풀링이 겹치지 않도록 통제하고, 감시인·드럼·윈치 측이 같은 정지 신호를 쓰는지 확인합니다.',
    '모든 구동을 정지하고 재가동을 막습니다. 조정 후 장비 안정·잔류장력·내부 퇴거를 양쪽에서 다시 확인한 뒤 지휘자가 재개를 지시합니다.',
    '포설 종료, 드럼 고정, 잔여 케이블 보호, 전원 퇴거와 덮개 복구를 각 담당자와 대조해 인계합니다.'],
  ['lift dig', '인양 + 관로', '관·맨홀 부재를 굴착부로 내릴 때', '단부 침하·부재 쏠림·하부 진입 시 정지',
    '단관·묶음관·맨홀 부재별로 1회 수량·중량·무게중심과 지지점을 구분합니다. 굴착부 단면에 장비 지지점, 흙막이, 지하 시설, 부재의 회전·안착 범위를 함께 표시합니다.',
    '지지 지반과 굴착 가장자리의 안정성을 확인하고 인양물이 지나갈 구역과 안착부에서 인원을 대피시킵니다. 받침과 구름방지를 먼저 준비합니다.',
    '장비 받침 침하, 단부 균열, 슬링 미끄러짐과 관 끝과 부재의 선회 범위를 감시합니다. 매달린 하중과 흙막이 사이에 들어가지 않습니다.',
    '쏠림·침하가 생기면 위험구역을 통제합니다. 지휘 아래 하중을 안전하게 지지하고 지반·받침·걸이 위치와 인양 경로를 재검토한 뒤 재개합니다.',
    '관이나 부재가 안정적으로 안착하고 구름·이탈이 방지된 뒤에 줄걸이를 풉니다. 굴착부 방호와 잔여 관 고정 상태를 인계합니다.'],
  ['lift pull', '인양 + 포설', '드럼 하차에서 포설로 전환', '드럼이 매달려 있거나 받침이 불안하면 풀링 금지',
    '케이블을 감은 드럼과 별도 케이블 묶음을 나눕니다. 드럼 자중 포함 총중량과 전용 축·빔 제원, 하차 반경, 포설대의 용량·위치를 대조합니다.',
    '축 양단의 이탈방지와 플랜지 간격을 확인합니다. 드럼 하부와 포설대 사이를 비우고 안착·고정과 인양구 해체를 확인한 뒤 포설을 준비합니다.',
    '풀링 중 드럼 지지부의 이동, 축 이탈, 편회전과 제동 이상을 감시합니다. 회전부와 케이블이 감겨 들어가는 곳에 접근하지 않습니다.',
    '드럼·윈치·캐터필러를 모두 정지하고 재가동과 잔류장력을 통제합니다. 지지·고정과 제동을 재확인하고 포설 담당자와 재개 신호를 맞춥니다.',
    '잔여 케이블 끝단을 보호하고 드럼을 고정합니다. 회수 시 달라진 총중량·상차 반경과 줄걸이를 다시 대조합니다.'],
  ['lift space', '인양 + 밀폐', '맨홀 부재 또는 뚜껑 이동', '개구부 아래 사람이 있거나 방호가 풀리면 정지',
    '맨홀 본체·상판과 뚜껑을 별도 품목으로 적습니다. 부재 인양점과 뚜껑 개방기를 구분하고 인양 경로가 감시·환기·구조 위치와 겹치지 않게 합니다.',
    '인양물 하부와 맨홀 내부에 사람이 없는지 확인합니다. 뚜껑은 전용 개방기로 옮기고 즉시 개구부를 방호합니다. 인양 종료 후 별도로 진입 요건을 확인합니다.',
    '출입 중 머리 위 부재 이동을 통제합니다. 신호수와 감시인의 역할을 분리하고 환기 호스·구조장비·출입로를 비워 둡니다.',
    '방호·환기·통신이 끊기면 작업을 멈추고 퇴거합니다. 부재 고정과 방호를 복구하고 재측정·평가, 허가와 구조 준비를 확인한 뒤 진입합니다.',
    '인원·공구 전부가 나온 것을 확인합니다. 덮개의 맞물림·들뜸·잠금과 통행 안전을 확인한 뒤 방호를 해제합니다.'],
  ['pull space', '포설 + 밀폐', '맨홀 내부 준비와 풀링 분리', '풀링 중 내부 무인 유지 · 조정 전 모든 구동 정지',
    '내부 준비·퇴거·풀링·조정 시 재진입을 시간대별로 나눕니다. 맨홀별 감시인, 인원 대조 방법과 구동부 간 정지 신호를 정합니다.',
    '진입 전 허가·측정·환기·감시·구조 준비를 확인합니다. 내부 준비 후 각 개소의 전원 퇴거와 공구 회수를 대조하고 무인 확인을 받습니다.',
    '풀링 중 맨홀·전력구 출입을 차단합니다. 내부 진입 요청이나 신호 두절 시 윈치와 캐터필러 등 모든 구동을 멈춥니다.',
    '재가동 방지와 잔류장력 통제 후 재측정·평가 및 진입 요건을 확인합니다. 조정 뒤 다시 전원 퇴거를 대조하고 지휘자 신호로만 구동합니다.',
    '각 개소의 입·퇴장 시각, 측정 및 무인 확인 기록과 여유장 보호, 출입구 복구 상태를 함께 확인합니다.'],
  ['dig space', '관로 + 밀폐', '굴착부와 맨홀 사이의 유입', '침수·토사 유입이나 공기 이상 시 즉시 대피',
    '굴착부와 연결된 맨홀·관로의 물·가스 유입 경로, 밀폐공간 해당 여부와 대피 동선을 조사합니다.',
    '배수와 유입 방지, 단부 방호, 출입로 및 해당 진입 허가·측정·환기 상태를 확인합니다.',
    '강우·용수·토사 유입, 흙막이 변형과 공기 상태를 함께 감시하고 대피로를 확보합니다.',
    '유입 원인을 통제하고 굴착부 안전과 공기 상태를 다시 평가합니다. 출입로와 구조 준비를 확인한 후 재진입합니다.',
    '관통부·개구부를 안전하게 복구하고 잔여 굴착부 방호·배수와 출입 통제 상태를 인계합니다.'],
  ['dig pull', '관로 + 포설', '굴착 구간을 지나는 포설', '관로 막힘·장력 이상 시 무리한 견인 금지',
    '관로 인계·도통 결과와 미복구 구간을 확인하고 장력 방향이 굴착부와 작업 통로에 미치는 영향을 검토합니다.',
    '입구·출구와 대상 관을 대조하고 관단 보호·롤러 고정, 굴착 단부 방호를 확인한 뒤 구동합니다.',
    '장력과 관 입구의 눌림·마찰 및 굴착 단부 이상을 확인하고 장력선과 굴착부 사이를 통제합니다.',
    '구동과 잔류장력을 통제한 뒤 막힘·손상 원인을 확인합니다. 필요한 도통 확인·보수 후 재평가합니다.',
    '케이블 보호와 관단 마감, 되메우기 전 매설 상태 및 구간별 인계 기록을 확인합니다.'],
  ['lift traffic', '인양 + 교통', '차로 위 인양과 우회 통행', '차량·보행자가 인양 경로에 들어오면 정지',
    '아웃트리거·선회반경·인양물 이동 구역을 교통통제도에 겹쳐 표시하고 양중 신호수와 교통 유도자를 구분합니다.',
    '우회로와 차단시설을 먼저 설치한 뒤 양중 신호수와 교통 유도자의 위치·통신을 시험합니다.',
    '차량·보행자 접근과 긴 부재의 회전 범위를 감시하고 통행자 머리 위로 하중을 이동하지 않습니다.',
    '우회 동선과 차단시설을 복구하고 통제구역 내 사람·차량이 없는지 양쪽 담당자가 확인합니다.',
    '부재 안착과 장비·받침 회수를 확인한 후 노면과 시야를 점검해 통행을 재개합니다.'],
  ['lift electric', '인양 + 전기', '붐과 충전부의 접근', '충전부 이격과 방호가 확인되지 않으면 인양 보류',
    '붐·와이어·인양물의 최대 도달 범위와 충전부를 도면에 표시합니다. 전압별 이격, 정전·방호와 감시 방법을 검토합니다.',
    '전기 담당자와 실제 충전 범위·정전 확인·방호 및 접근 한계를 대조하고 신호 위치를 정합니다.',
    '붐의 이동과 하중 흔들림까지 감시합니다. 이격 유지가 어렵거나 경계가 불분명해지면 즉시 멈춥니다.',
    '전기 담당자가 전기 위험과 해당 방호 복구를 확인한 후 인양 경로와 신호를 다시 공유합니다.',
    '장비·달기구·인원이 전기작업 구역에서 철수했는지 담당자와 대조한 뒤 해당 복전 절차로 인계합니다.'],
  ['dig traffic', '관로 + 교통', '단부와 우회 통로의 간섭', '우회로가 막히거나 복공이 흔들리면 통행 차단',
    '굴착기 후진·선회 경로, 굴착 단부, 보행 우회와 차량 하중이 겹치는 구간을 표시합니다.',
    '유도자와 보행 동선을 분리하고 단부 방호·통행용 덮개·표지를 대조합니다.',
    '차량 진동에 의한 단부 균열·침하, 덮개 이탈과 보행자 우회 경로를 감시합니다.',
    '굴착부와 노면을 재점검하고 통행 하중 및 방호 조건을 확인한 뒤 통제를 조정합니다.',
    '되메우기·포장과 단차, 방호·표지 철거 순서를 확인한 뒤 통행을 재개합니다.'],
  ['space traffic', '밀폐 + 교통', '개구부 옆 차량 통행', '차량이 방호선에 진입하거나 구조로가 막히면 정지',
    '진입부·환기 흡입구·구조장비 위치를 차량 통행 및 배기가스 영향에서 분리합니다.',
    '차량 통제와 감시인을 별도로 배치하고 개구부 방호, 신선한 급기 위치와 구조 통로를 확인합니다.',
    '차량 배기가스 유입·방호물 이동·통신 상태를 감시하고 이상 시 퇴거시킵니다.',
    '차단선·급기와 구조 통로를 복구하고 공기 재측정·평가 및 재진입 요건을 확인합니다.',
    '내부 인원 대조와 뚜껑 안착·잠금, 노면 단차를 확인한 뒤 교통통제를 해제합니다.'],
  ['pull traffic', '포설 + 교통', '견인선과 통행로 교차', '차량이 케이블·견인선을 넘을 우려가 있으면 정지',
    '드럼·윈치 배치와 장력 방향을 우회 동선과 대조해 교차부 차단 방법을 정합니다.',
    '통행 구역과 회전부·견인선을 물리적으로 분리하고 양단 통신을 시험합니다.',
    '우회로 이탈, 케이블 처짐과 차량 접근을 감시하고 접촉 우려 시 전체 구동을 멈춥니다.',
    '외부 간섭을 제거하고 케이블 손상과 장력·구획을 다시 점검한 뒤 신호를 맞춥니다.',
    '통행 구간의 잔여 케이블·장비·임시 방호를 확인하고 안전한 순서로 통제를 해제합니다.'],
  ['dig electric', '관로 + 전기', '기존 전력선 근접 굴착', '미확인 매설물 노출·손상 우려 시 굴착 정지',
    '기존 전력선의 위치·깊이·운전 상태와 관리부서 입회, 보호 및 굴착 방법을 검토합니다.',
    '표시 위치와 현장을 대조하고 해당 정전·방호·입회 조건과 장비 접근 한계를 확인합니다.',
    '도면과 다른 관이나 케이블을 발견하면 접촉하지 않고 작업을 멈춰 접근을 통제합니다.',
    '관리부서와 설비를 재식별하고 전기 위험 제거·보호 방법과 변경된 굴착 범위를 확인합니다.',
    '되메우기 전 기존 설비의 보호·손상 여부와 위치 기록을 확인해 관리부서에 인계합니다.'],
  ['pull electric', '포설 + 전기', '기설 케이블과 포설 대상 구분', '대상 회선·전기 상태가 불명확하면 조작 보류',
    '포설 경로의 기존 회선과 신규 케이블 양단을 표시하고 정전·방호가 필요한 구간을 구분합니다.',
    '양단에서 표찰·도면과 실제 케이블을 대조하고 해당 전기 안전조치를 확인합니다.',
    '회전부·장력선이 기존 전력설비와 방호를 침범하지 않는지 감시합니다.',
    '회선과 안전조치를 재확인하고 경로·방호·양단 신호가 모두 복구된 뒤 포설을 재개합니다.',
    '신규·기설 양단의 식별 표시와 보호 상태를 대조하고 접속·시험 담당자에게 인계합니다.'],
  ['space electric', '밀폐 + 전기', '밀폐공간 안의 전기작업', '진입 허가와 전기 안전조치 중 하나라도 빠지면 보류',
    '밀폐공간 진입 절차와 전기작업 대상·정전 범위, 비상 시 외부 차단·구조 요청 방법을 함께 정합니다.',
    '공기 상태와 진입 허가, 작업 대상과 해당 검전·접지·방호를 각각 확인합니다.',
    '침수·결로와 통신·환기 상태, 전기 방호 이탈을 감시하고 이상 시 중지·대피합니다.',
    '공기 재측정 및 재진입 절차와 전기 안전조치 복구를 각 담당자가 다시 확인합니다.',
    '출입 명부와 내부 인원·공구 철수를 대조한 뒤 전기작업 종료 상태를 복전 담당자에게 인계합니다.'],
  ['electric traffic', '전기 + 교통', '차량과 전기작업 구역 분리', '통행 차량의 전기 방호구역 침범 시 정지',
    '통행 차량의 높이·경로와 전기작업 경계를 대조하고 우회·접근 차단 구역을 정합니다.',
    '충전부 접근 한계와 차량 통제 위치를 공유하고 방호·표지를 점검합니다.',
    '차량 진입으로 전기작업 경계나 작업자 대피로가 침범되지 않는지 감시합니다.',
    '우회 통로와 전기 방호의 복구 상태를 확인하고 유도자와 재개 신호를 맞춥니다.',
    '통행 구역에서 전기작업 장비와 임시 설비가 철수했는지 확인한 뒤 개방합니다.']
];

const jointBox = document.querySelector('#joint');
const jointAlerts = document.querySelector('#joint-alerts');
const jointMore = document.querySelector('#joint-more');
const jointCount = document.querySelector('#joint-count');
const rig = document.querySelector('#rig');
const rigPlan = document.querySelector('#rig-plan');
const methodNote = document.querySelector('#method-note');
const rigPicker = document.querySelector('#rig-picker');
const drawings = [...rigPicker.querySelectorAll('button')].map(button => {
  const id = button.dataset.drawing;
  const card = document.getElementById('rig-' + id);
  const sheet = document.querySelector('[data-load="' + id + '"]');
  button.setAttribute('aria-controls', card.id);
  return { id, button, card, sheet, topic: card.dataset.topic };
});
const foldButton = document.querySelector('#rig-fold');
function unfoldRig(open) {
  rig.classList.toggle('is-folded', !open);
  foldButton.setAttribute('aria-expanded', String(open));
  foldButton.textContent = open ? '그림 접기' : '그림 보기';
}
foldButton.addEventListener('click', () => unfoldRig(rig.classList.contains('is-folded')));
let activeDrawing = '';
let allowedDrawings = [];
let jointExpanded = false;
let currentPairs = [];
const scheduleRows = [...document.querySelectorAll('.schedule-row')];
const slotByPhase = ['2', '6', '7', '8', '9'];
const phaseNames = ['계획', '착수', '작업 중', '재개', '종료'];
const jointGroups = combinations.map(([types, label, name, stop, ...actions]) => {
  const match = types.split(' ');
  const key = match.join('-');
  const items = actions.map((action, index) => {
    const slot = slotByPhase[index];
    const item = document.createElement('div');
    item.className = 'schedule-item joint-item';
    item.dataset.combo = types;
    item.id = 'combo-' + key + '-' + index;
    const title = label + ' · ' + name;
    // Only fixed editorial copy enters this template. URL values are never inserted.
    item.innerHTML = `<div class="check-row"><label><input type="checkbox" id="ck-${item.id}">
      <span class="job-tag">복합</span><span class="item-name">${label}</span>
      <span class="schedule-kind">${phaseNames[index]}</span><span class="quick-note">${action}</span>
    </label></div><details><summary aria-label="${title} 세부 확인">상세</summary>
      <p><strong>${name}</strong>　${action}</p><p class="stop-rule">${stop}</p>
      <p class="resource-notes">공종별 점검 항목을 바탕으로 정리한 현장 확인 예시 · <a href="#joint">조합별 주의사항</a></p></details>`;
    item.dataset.kind = '3';
    document.querySelector('#day-' + slot + ' .schedule-items').append(item);
    return item;
  });
  const summary = document.createElement('a');
  summary.className = 'joint-row';
  summary.dataset.combo = types;
  summary.innerHTML = `<b>${label}</b><span>${name}</span><strong>${stop}</strong><span class="jump">점검 ↓</span>`;
  jointAlerts.append(summary);
  return { match, summary, items };
});

function showJointSummary() {
  jointMore.hidden = currentPairs.length <= 4;
  jointMore.setAttribute('aria-expanded', String(jointExpanded));
  jointMore.textContent = jointExpanded ? '접기' : '나머지 ' + Math.max(0, currentPairs.length - 4) + '개 조합 보기';
  for (const [index, group] of currentPairs.entries()) {
    group.summary.classList.toggle('folded', !jointExpanded && index >= 4);
  }
}
jointMore.addEventListener('click', () => {
  jointExpanded = !jointExpanded;
  showJointSummary();
});

function updatePresets() {
  const selected = new Set(workOptions.filter(input => input.checked).map(input => input.value));
  for (const preset of presets) {
    const types = workTypes(preset.dataset.preset);
    preset.setAttribute('aria-pressed', String(types.length === selected.size && types.every(type => selected.has(type)) &&
      (preset.dataset.preset !== 'lift dig' || (preset.dataset.view || 'pipe') === activeDrawing)));
  }
}

const lesson = document.querySelector('#lift-samples');
const mathPane = document.querySelector('#lift-math');
const examples = [...lesson.querySelectorAll('[data-example]')];
function updateSamples() {
  const applicable = examples.filter(button => allowedDrawings.some(item=>item.id===button.dataset.example));
  const current = applicable.find(button => button.dataset.example === activeDrawing) ?? applicable[0];
  for (const button of examples) {
    button.hidden = !applicable.includes(button);
    button.setAttribute('aria-pressed',String(button === current));
    const card = lesson.querySelector('[data-sample="'+button.dataset.example+'"]');
    card.hidden = button.hidden;
    card.classList.toggle('sample-current',button === current);
  }
  lesson.querySelector('summary span').textContent = applicable.map(button=>button.textContent).join(' · ');
  const lifting = allowedDrawings.some(item => item.id !== 'empty');
  mathPane.hidden = lesson.hidden = !lifting;
}
for (const button of examples) button.addEventListener('click',()=>showDrawing(button.dataset.example));
const loadField = document.querySelector('#load-kg');
const angleField = document.querySelector('#angle-theta');
const comparison = document.querySelector('#angle-rows');
const units = new Intl.NumberFormat('ko-KR',{minimumFractionDigits:1,maximumFractionDigits:1});
function calculateTension() {
  const mass = loadField.valueAsNumber;
  const valid = Number.isFinite(mass) && mass>=0.01 && mass<=100000;
  loadField.setAttribute('aria-invalid',String(!valid));
  const deg = angleField.valueAsNumber, a = deg*Math.PI/180, alpha = 180 - 2*deg;
  const sin = Math.sin(a), cos = Math.cos(a);
  const dx = Math.min(143,120/Math.tan(a)), x = 180-dx, y = 150-dx*Math.tan(a);
  const attr = (id,k,v) => document.getElementById(id).setAttribute(k,v);
  const show = (id,v) => {document.getElementById(id).textContent=v;};
  attr('leg-diagram','d','M'+x+' 150L180 '+y+'L'+(180+dx)+' 150');
  attr('angle-arc','d','M'+(x+24)+' 150A24 24 0 0 0 '+(x+24*cos)+' '+(150-24*sin));
  attr('spread-arc','d','M'+(180-25*cos)+' '+(y+25*sin)+'A25 25 0 0 0 '+(180+25*cos)+' '+(y+25*sin));
  attr('hook-ring','cy',y-6);
  attr('beam-bar','x',Math.min(120,x-12));
  attr('beam-bar','width',Math.max(120,2*(dx+12)));
  attr('top-angle','y',y+49);
  attr('bottom-angle','x',x+28);
  show('theta-read',deg+'°');
  show('top-angle','α '+alpha+'°');
  show('bottom-angle','θ '+deg+'°');
  show('beam-label',valid ? mass.toLocaleString('ko-KR',{maximumFractionDigits:4})+' kg' : '입력 확인');
  const T = mass/(2*sin);
  show('t-value', valid ? '한 줄 '+units.format(T)+' kgf  ·  '+(T*0.00980665).toFixed(3)+' kN' : '질량 입력값 확인');
  show('t-detail',valid ? mass.toLocaleString('ko-KR',{maximumFractionDigits:4})+' ÷ (2 × '+sin.toFixed(4)+')  ·  수직 대비 '+(1/sin).toFixed(3)+'배' : '0.01~100,000 kg 범위에서 입력하세요.');
  comparison.replaceChildren();
  const angles = [...new Set([90,60,45,30,deg])].sort((u,v)=>v-u);
  for (const angle of angles) {
    const factor = 1/Math.sin(angle*Math.PI/180);
    const el = document.createElement('div');
    el.className = 'angle-row'+(angle===deg?' chosen':'');
    el.style.setProperty('--bar',Math.min(100,50*factor)+'%');
    const cells = [angle+'°',angle===90?'평행':(180-2*angle)+'°',factor.toFixed(3), valid ? units.format(mass*factor/2):'—'];
    for (const cell of cells) {
      const span = document.createElement('span');
      span.textContent = cell;
      el.append(span);
    }
    comparison.append(el);
  }
}
for (const el of [loadField,angleField]) el.addEventListener('input',calculateTension);
document.querySelector('#reset-math').addEventListener('click',()=>{
  loadField.value = '310';
  angleField.value = '60';
  calculateTension();
});
calculateTension();

function showDrawing(id) {
  unfoldRig(true);
  shareFeedback.textContent = '';
  shareField.hidden = true;
  activeDrawing = id;
  updateSamples();
  updatePresets();
  for (const drawing of drawings) {
    const active = id === drawing.id;
    drawing.button.setAttribute('aria-pressed', String(active));
    drawing.card.classList.toggle('is-active', active);
  }
}
for (const { id, button } of drawings) button.addEventListener('click', () => showDrawing(id));
function showCombinations(selected, phase) {
  jointExpanded = false;
  currentPairs = [];
  for (const group of jointGroups) {
    const applies = group.match.every(type => selected.has(type));
    group.summary.hidden = !applies;
    for (const item of group.items) item.hidden = !applies;
    if (!applies) continue;
    currentPairs.push(group);
    const first = group.items.find(item => !item.hidden && !item.closest('.schedule-row').hidden);
    group.summary.href = '#' + first.id;
  }
  jointBox.hidden = !currentPairs.length;
  jointCount.textContent = currentPairs.length + '개 조합 · ' +
    (phase === 'all' ? '단계별' : stageOptions.find(s => s.value === phase).labels[0].textContent.trim()) + ' 추가 점검 ' +
    currentPairs.length * (phase === 'all' ? 5 : 1) + '건';
  showJointSummary();
  const lifting = selected.has('lift');
  const specific = ['dig', 'pull', 'space'].some(type => selected.has(type));
  allowedDrawings = drawings.filter(({ button, card, sheet, topic }) => {
    const match = topic === 'pair' ? selected.has('pull') && selected.has('space')
      : lifting && (!specific || selected.has(topic) || (card.id === 'rig-body' && selected.has('dig')));
    button.hidden = card.hidden = !match;
    if (sheet) sheet.hidden = !match;
    return match;
  });
  rig.hidden = !allowedDrawings.length;
  updateSamples();
  rigPicker.hidden = allowedDrawings.length < 2;
  methodNote.hidden = rigPlan.hidden = document.querySelector('#rig-caution').hidden = !lifting;
  document.querySelector('#excavator-rule').hidden = !selected.has('dig');
  document.querySelector('#rig-title').textContent = lifting ? '품목별 체결과 작업 순서' : '포설과 밀폐공간 출입 순서';
  if (!allowedDrawings.some(d => d.id === activeDrawing)) showDrawing(allowedDrawings[0]?.id ?? '');
}

const presets = [...document.querySelectorAll('[data-preset]')];
for (const preset of presets) {
  preset.addEventListener('click', () => {
    const types = workTypes(preset.dataset.preset);
    for (const input of workOptions) input.checked = types.includes(input.value);
    activeDrawing = '';
    showSelection();
    if (preset.dataset.view) showDrawing(preset.dataset.view);
  });
}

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
const dayGroups = scheduleRows.map(row => {
  const count = document.createElement('span');
  count.className = 'schedule-count';
  row.firstElementChild.append(count);
  return { count, inputs: [...row.querySelectorAll('input[type="checkbox"]')] };
});
const milestoneDates = [...schedule.querySelectorAll('[data-date-offset]')];
const dateLabel = document.querySelector('#schedule-date');
const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  weekday: 'short',
  timeZone: 'UTC',
});

const taskKinds = ['서류','현장+서류','현장준수','복합작업'];
const toolsBar = schedule.querySelector('.day-tools');
const kindTotals = document.querySelector('#kind-totals');
const taskGroups = [];
for (const row of scheduleRows) {
  const list = row.querySelector('.schedule-items');
  const items = [...list.querySelectorAll('.schedule-item')];
  for (const [kind, label] of taskKinds.entries()) {
    const tasks = items.filter(el => +el.dataset.kind === kind);
    if (!tasks.length) continue;
    const section = document.createElement('div');
    section.className = 'task-group';
    section.dataset.kind = kind;
    const heading = document.createElement('strong');
    heading.className = 'kind-label';
    const ul = document.createElement('div');
    ul.className = 'task-set';
    for (const task of tasks) {
      const name = task.querySelector('.item-name');
      const input = task.querySelector('input');
      const detail = task.querySelector('details');
      const small = task.querySelector('.schedule-kind');
      if (kind === 3) { small.textContent = '복합'; name.dataset.brief = ' · ' + detail.querySelector('strong').textContent; }
      const num = document.createElement('span');
      num.className = 'display-num';
      num.setAttribute('aria-hidden', 'true');
      small.before(num);
      const clickLabel = task.querySelector('label');
      clickLabel.addEventListener('click', event => {
        if (event.target === input || !schedule.classList.contains('pills-view')) return;
        event.preventDefault();
        detail.open = !detail.open;
      });
      detail.addEventListener('toggle', () => {
        if (!detail.open || !schedule.classList.contains('pills-view') || !task.matches(':focus-within')) return;
        if (task.getBoundingClientRect().bottom > innerHeight) task.scrollIntoView({block:'nearest'});
      });
      ul.append(task);
    }
    section.append(heading,ul);
    list.append(section);
    taskGroups.push({kind, label, heading, tasks, section});
  }
}
function arrangeTasks() {
  let num = 0;
  const counts = [0,0,0,0];
  for (const {kind,label,heading,tasks,section} of taskGroups) {
    const shown = tasks.filter(task => !task.hidden && !task.closest('.schedule-row').hidden);
    section.hidden = !shown.length;
    heading.textContent = label + ' ' + shown.length + '건';
    counts[kind] += shown.length;
    for (const task of shown) task.querySelector('.display-num').textContent = ++num;
  }
  kindTotals.replaceChildren();
  for (const [kind,total] of counts.entries()) {
    if (!total) continue;
    const el = document.createElement('span');
    el.dataset.kind = kind;
    el.textContent = taskKinds[kind] + ' ' + total;
    kindTotals.append(el);
  }
}
function setView(view) {
  schedule.classList.toggle('pills-view',view === 'pills');
  for (const button of toolsBar.querySelectorAll('button')) button.setAttribute('aria-pressed',String(button.dataset.layout === view));
  toolsBar.querySelector('.legend-text').innerHTML = '<span class="critical">★</span> 중요 · ' + (view==='pills' ? '체크칸은 완료 표시, 제목은 상세 보기' : '체크칸은 완료 표시, 상세에서 근거 확인');
}
for (const button of toolsBar.querySelectorAll('button')) button.addEventListener('click',()=>setView(button.dataset.layout));
toolsBar.hidden = false;
setView('pills');

function showReviewDates(date) {
  const text = document.querySelector('#review-window');
  if (!date) {
    text.textContent = '감리 대상은 4~5영업일 전 사전 접수 권장';
    return;
  }
  const day = new Date(date);
  const labels = [];
  let days = 0;
  while (days < 5) {
    day.setUTCDate(day.getUTCDate() - 1);
    if (day.getUTCDay() % 6 === 0) continue;
    if (++days >= 4) labels.unshift((day.getUTCMonth()+1) + '/' + day.getUTCDate());
  }
  text.textContent = '사전 접수 권장 ' + labels.join('~') + ' · 4~5영업일 전, 주말만 제외. 공휴일은 별도 조정';
}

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
  showCombinations(selected, stage.value);
  arrangeTasks();
  updatePresets();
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
  showReviewDates(date);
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
  activeDrawing = '';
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
  if (!rig.hidden && allowedDrawings.length > 1) url.searchParams.set('view', activeDrawing);
  url.hash = resultsTitle.id;
  if (!rig.hidden && !rig.classList.contains('is-folded')) {
    if (!mathPane.hidden && mathPane.open && lastLesson === mathPane) url.hash = mathPane.id;
    else if (!lesson.hidden && lesson.open) url.hash = lesson.id;
    else if (!mathPane.hidden && mathPane.open) url.hash = mathPane.id;
  }
  return url.href;
}

let lastLesson;
for (const detail of [lesson,mathPane]) {
  detail.addEventListener('toggle',()=>{if (detail.open) lastLesson=detail;});
}
let feedbackTimer;
function closeFeedback() {
  clearTimeout(feedbackTimer);
  shareField.hidden = true;
  shareFeedback.textContent = '';
  copyButton.focus({ preventScroll: true });
}
document.querySelector('#close-feedback').addEventListener('click', closeFeedback);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && shareFeedback.textContent) closeFeedback();
});
copyButton.addEventListener('click', async () => {
  clearTimeout(feedbackTimer);
  const link = selectionLink();
  try {
    await navigator.clipboard.writeText(link);
    shareField.hidden = true;
    feedbackTimer = setTimeout(() => { shareFeedback.textContent = ''; }, 3500);
    shareFeedback.textContent = link === selectionLink()
      ? '선택 링크를 복사했습니다. 연습용 계산값과 체크 결과는 공유되지 않습니다.'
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
  const selected = new Set(visible);
  for (const { count, inputs } of dayGroups) {
    const active = inputs.filter(input => selected.has(input));
    count.hidden = active.length === 0;
    if (count.hidden) continue;
    const done = active.filter(input => input.checked).length;
    count.textContent = done + ' / ' + active.length + '건 확인';
    count.classList.toggle('done', done === active.length);
  }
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
for (const button of document.querySelectorAll('#print-site, #print-top')) {
  button.addEventListener('click', () => window.print());
}
document.querySelector('.head-actions').hidden = false;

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
  if ((target === rig || target === rigPlan || target === mathPane || target === methodNote || target === lesson) && (target.hidden || rig.hidden)) {
    workOptions.find(option => option.value === 'lift').checked = true;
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
  if (target === rig || rig.contains(target)) unfoldRig(true);
  if (target === lesson || target === mathPane) lastLesson = target;
  if (target instanceof HTMLDetailsElement) target.open = true;
  if (target.matches('.schedule-item')) target.querySelector('details').open = true;
  if (target.matches('.schedule-item, #lift-math, #lift-samples, #rig-plan, #method-note')) {
    requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
}

window.addEventListener('hashchange', openLinkedSection);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === window.location.hash) openLinkedSection();
});
rig.classList.add('js-rig');
workPicker.hidden = false;
document.querySelector('#check-controls').hidden = false;
document.querySelector('#check-actions').hidden = false;
scheduleActions.hidden = false;
const restored = restoreSelection();
showScheduleDates();
showSelection();
const sharedView = new URLSearchParams(location.search).get('view');
if (allowedDrawings.some(d => d.id === sharedView)) showDrawing(sharedView);
openLinkedSection();
if (restored && window.location.hash === '#checklist') {
  requestAnimationFrame(() => resultsTitle.scrollIntoView({ block: 'start', behavior: 'instant' }));
}
