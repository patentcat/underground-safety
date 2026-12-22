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
    '나선형 파형관 롤·직관·맨홀 부재별로 1회 수량·중량·무게중심과 지지점을 구분합니다. 굴착부 단면에 장비 지지점, 흙막이, 지하 시설, 부재의 회전·안착 범위를 함께 표시합니다.',
    '지지 지반과 굴착 가장자리의 안정성을 확인하고 인양물이 지나갈 구역과 안착부에서 인원을 대피시킵니다. 받침과 구름방지를 먼저 준비합니다.',
    '장비 받침 침하, 단부 균열, 슬링 미끄러짐과 관 끝과 부재의 선회 범위를 감시합니다. 매달린 하중과 흙막이 사이에 들어가지 않습니다.',
    '쏠림·침하가 생기면 위험구역을 통제합니다. 지휘 아래 하중을 안전하게 지지하고 지반·받침·걸이 위치와 인양 경로를 재검토한 뒤 재개합니다.',
    '관이나 부재가 안정적으로 안착하고 구름·이탈이 방지된 뒤에 줄걸이를 풉니다. 굴착부 방호와 잔여 관 고정 상태를 인계합니다.'],
  ['lift pull', '인양 + 포설', '드럼 하차에서 포설로 전환', '드럼이 매달려 있거나 받침이 불안하면 풀링 금지',
    '케이블 드럼은 세워서 한 통씩 옮깁니다. 드럼 자중 포함 총중량과 전용 축·빔 제원, 하차 반경, 포설대의 용량·위치를 대조합니다.',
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

// 관공서 공휴일과 대체공휴일. 임시공휴일과 사내 휴무일은 들어 있지 않다. 해마다 추가한다.
const holidays = {
  '2026-12-25': '성탄절',
  '2027-01-01': '신정', '2027-02-06': '설 연휴', '2027-02-07': '설날', '2027-02-08': '설 연휴', '2027-02-09': '대체공휴일',
  '2027-03-01': '삼일절', '2027-05-01': '노동절', '2027-05-03': '대체공휴일', '2027-05-05': '어린이날', '2027-05-13': '부처님오신날',
  '2027-06-06': '현충일', '2027-07-17': '제헌절', '2027-07-19': '대체공휴일', '2027-08-15': '광복절', '2027-08-16': '대체공휴일',
  '2027-09-14': '추석 연휴', '2027-09-15': '추석', '2027-09-16': '추석 연휴', '2027-10-03': '개천절', '2027-10-04': '대체공휴일',
  '2027-10-09': '한글날', '2027-10-11': '대체공휴일', '2027-12-25': '성탄절', '2027-12-27': '대체공휴일',
};
const holidayLimit = '2027-12-31';
const dayKey = day => day.toISOString().slice(0, 10);
const offDay = day => holidays[dayKey(day)] ?? { 0: '일요일', 6: '토요일' }[day.getUTCDay()] ?? '';
function workdayBefore(day) {
  const prior = new Date(day);
  do prior.setUTCDate(prior.getUTCDate() - 1); while (offDay(prior));
  return prior;
}
const shortDate = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'UTC' });
function offNote(day, offset) {
  const reason = offDay(day);
  if (!reason || offset > 0) return '';
  return offset === 0 ? `${reason} · 휴일 작업 여부 확인` : `${reason} → ${shortDate.format(workdayBefore(day))}까지`;
}
const offNotes = new Map(milestoneDates.map(time => {
  const note = document.createElement('span');
  note.className = 'off-note';
  note.hidden = true;
  time.after(note);
  return [time, note];
}));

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
        // 체크칸 둘레를 눌러도 상세가 열리지 않고 체크되게 한다.
        if (event.clientX && event.clientX <= input.getBoundingClientRect().right + 8) return;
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
    if (offDay(day)) continue;
    if (++days >= 4) labels.unshift((day.getUTCMonth()+1) + '/' + day.getUTCDate());
  }
  text.textContent = '사전 접수 권장 ' + labels.join('~') + ' · 4~5영업일 전, 주말·공휴일 제외';
}

// 기록은 이 기기의 브라우저에만 저장한다. 저장이 막힌 환경에서도 화면은 그대로 동작한다.
const keep = {
  read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } },
  drop(key) { try { localStorage.removeItem(key); } catch { /* 저장소를 쓸 수 없는 환경 */ } },
};
const checksKey = 'underground-safety:checks';
const priorKey = checksKey + ':prev';
const savedNote = document.querySelector('#saved-note');
const savedText = document.querySelector('#saved-text');
const savedLoad = document.querySelector('#saved-load');
const savedClear = document.querySelector('#saved-clear');
// 착수·작업 중·재개·종료 점검은 날마다 다시 한다. 계획 단계와 준공 전 항목은 이어서 쓴다.
const dailyChecks = new Set(checks.filter(input => {
  const stage = input.closest('[data-stage-content]')?.dataset.stageContent;
  return stage && !workTypes(stage).includes('plan') && !input.closest('#day-10, [data-carry]');
}).map(input => input.id));
let heldChecks = null, heldIsCurrent = false, canSave = false, saveFailed = false, noteAction = null;
// 야간작업이 자정을 넘겨도 이어지도록 하루를 아침 6시에 바꾼다.
function today(ago = 0) {
  const now = new Date(Date.now() - 6 * 3600000 - ago * 86400000);
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}
// 마지막으로 체크한 날. 화면만 다시 열거나 공종을 바꿔서는 달라지지 않는다.
let checkedDay = today();
const isoDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
function readChecks(saved = keep.read(checksKey)) {
  if (!saved || !Array.isArray(saved.ids)) return null;
  const known = new Set(checks.map(input => input.id));
  return {
    ids: saved.ids.filter(id => known.has(id)),
    date: isoDate(saved.date),
    stage: stageOptions.some(input => input.value === saved.stage) ? saved.stage : 'all',
    work: Array.isArray(saved.work) ? saved.work.filter(value => workOptions.some(input => input.value === value)) : [],
    savedAt: isoDate(saved.savedAt),
  };
}
// 이전 기록은 최근 것부터 다섯 건까지 보관한다.
function priorChecks() {
  const list = keep.read(priorKey);
  return Array.isArray(list) ? list.map(item => readChecks(item)).filter(item => item?.ids.length) : [];
}
function pushPrior(record, except) {
  const list = priorChecks().filter(item => JSON.stringify(item) !== JSON.stringify(except));
  if (record?.ids.length) list.unshift(record);
  if (list.length) keep.write(priorKey, list.slice(0, 5)); else keep.drop(priorKey);
}
function currentChecks() {
  return {
    ids: checks.filter(input => input.checked).map(input => input.id),
    date: workDate.value,
    stage: stageOptions.find(input => input.checked).value,
    work: workOptions.filter(input => input.checked).map(input => input.value),
    savedAt: checkedDay,
  };
}
function showNote(text, loadLabel = '', clearable = true) {
  savedText.textContent = text;
  savedLoad.textContent = loadLabel;
  savedLoad.hidden = !loadLabel;
  noteAction = null;
  savedClear.hidden = !clearable;
  savedNote.hidden = false;
}
const describe = saved => {
  const when = [saved.date && `작업예정일 ${saved.date}`, saved.savedAt && `${saved.savedAt} 저장`].filter(Boolean).join(', ');
  return `체크 ${saved.ids.length}건` + (when ? `(${when})` : '');
};
// 창을 열어 둔 채 날이 바뀌어도 어제의 당일 점검이 오늘 확인한 것으로 남지 않게 한다.
let openedDay = today();
function renewDay(justChanged) {
  if (openedDay === today()) return;
  openedDay = today();
  const old = checks.filter(input => input.checked && input !== justChanged && dailyChecks.has(input.id));
  if (!old.length) return;
  pushPrior({ ...currentChecks(), ids: checks.filter(input => input.checked && input !== justChanged).map(input => input.id) });
  for (const input of old) input.checked = false;
  heldChecks = heldIsCurrent ? heldChecks : null;
  if (!heldIsCurrent) showNote(`날이 바뀌어 당일 점검 ${old.length}건을 풀었습니다. 오늘 상태로 다시 확인하세요.`);
  updateChecklist();
}
for (const name of ['visibilitychange', 'pageshow', 'focus']) {
  (name === 'visibilitychange' ? document : window).addEventListener(name, () => { if (openedDay !== today()) saveChecks(); });
}
setInterval(() => { if (openedDay !== today()) saveChecks(); }, 60000);
function saveChecks(touched = false) {
  if (!canSave) return;
  renewDay(touched);
  if (heldIsCurrent && !touched) return;
  if (heldIsCurrent) {
    // 새로 체크하면 저장돼 있던 기록을 지우지 않고 따로 옮겨 둔다.
    pushPrior(heldChecks);
    heldIsCurrent = false;
    showNote(`이전 기록 ${describe(heldChecks)}을 따로 보관했습니다.`, '이전 기록 불러오기');
  }
  if (touched) checkedDay = today();
  const now = currentChecks();
  if (!now.ids.length && !now.work.length && !now.date && now.stage === 'all') { keep.drop(checksKey); return; }
  if (keep.write(checksKey, now) || saveFailed) return;
  saveFailed = true;
  showNote('이 브라우저에서는 체크가 저장되지 않습니다. 창을 닫기 전에 인쇄하거나 PDF로 저장하세요.', '', false);
}
function applyChecks(saved, withSelection) {
  const fresh = saved.savedAt === today();
  checkedDay = saved.savedAt || today();
  const ids = new Set(saved.ids.filter(id => fresh || !dailyChecks.has(id)));
  for (const input of checks) input.checked = ids.has(input.id);
  if (withSelection) {
    workDate.value = saved.date;
    for (const input of stageOptions) input.checked = input.value === saved.stage;
    for (const input of workOptions) input.checked = saved.work.includes(input.value);
  }
  if (!saved.ids.length) { savedNote.hidden = true; return; }
  const dropped = saved.ids.length - ids.size;
  showNote(`이 기기에 저장된 체크 ${ids.size}건을 불러왔습니다.` + (saved.date ? ` 작업예정일 ${saved.date}.` : '') + (saved.savedAt && !fresh ? ` ${saved.savedAt}에 저장했습니다. 장비 상태는 다시 확인하세요.` : '') +
    (dropped ? ` 다른 날 표시한 당일 점검 ${dropped}건은 오늘 다시 확인하도록 풀었습니다.` : ''));
}
function restoreChecks(fromLink) {
  const saved = readChecks(), prior = priorChecks()[0];
  if (saved) {
    const now = currentChecks();
    const same = saved.date === now.date && [...saved.work].sort().join() === [...now.work].sort().join();
    // 작업예정일이 지났거나, 날짜 없이 2주 넘게 둔 기록은 저절로 불러오지 않는다.
    const past = saved.date ? saved.date < today() : saved.savedAt < today(14);
    if (fromLink ? same : !past) applyChecks(saved, !fromLink);
    else if (saved.ids.length) {
      heldChecks = saved;
      heldIsCurrent = true;
      showNote(`이 기기에 ${past ? '지난' : '다른'} 작업의 ${describe(saved)}이 있습니다. 새로 체크하면 이 기록은 따로 보관합니다.`, '불러오기');
      return;
    }
  }
  if (!prior?.ids.length) return;
  heldChecks = prior;
  if (savedNote.hidden) showNote(`보관 중인 이전 기록 ${describe(prior)}이 있습니다.`, '이전 기록 불러오기');
  else showNote(savedText.textContent, '이전 기록 불러오기');
}
function clearChecks(record) {
  for (const input of checks) input.checked = false;
  updateChecklist();
  saveChecks(true);
  pushPrior(record);
  heldChecks = record;
  showNote(`체크 ${record.ids.length}건을 해제했습니다.`, '되돌리기');
}
savedLoad.addEventListener('click', () => {
  if (noteAction) { noteAction(); return; }
  const target = heldChecks, now = currentChecks();
  heldIsCurrent = false;
  heldChecks = null;
  applyChecks(target, true);
  pushPrior(now, target);
  if (now.ids.length) {
    heldChecks = now;
    showNote(savedText.textContent, '되돌리기');
  }
  showScheduleDates();
  showSelection();
});
savedClear.addEventListener('click', () => {
  if (!window.confirm('이 기기에 저장된 체크 기록과 보관 중인 이전 기록을 모두 지울까요? 되돌릴 수 없습니다.')) return;
  keep.drop(checksKey);
  keep.drop(priorKey);
  if (!heldIsCurrent) for (const input of checks) input.checked = false;
  heldChecks = null;
  heldIsCurrent = false;
  savedNote.hidden = true;
  updateChecklist();
});
// 같은 페이지를 두 창에서 열어 두면 나중 창이 먼저 창의 기록을 덮지 않게 한다.
window.addEventListener('storage', event => {
  if (event.key !== checksKey || !event.newValue) return;
  const other = readChecks();
  if (!other) return;
  heldChecks = other;
  heldIsCurrent = true;
  showNote(`다른 창에서 체크가 바뀌었습니다. 그 창의 기록은 ${describe(other)}입니다.`, '불러오기');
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
  saveChecks();
}

function showScheduleDates() {
  const date = workDate.valueAsDate;
  showReviewDates(date);
  dateLabel.textContent = date ? `작업예정일 ${dateFormatter.format(date)}` : '';
  if (date && dayKey(date) > holidayLimit) dateLabel.textContent += ' · 2028년부터는 공휴일을 직접 확인하세요';
  for (const time of milestoneDates) {
    const note = offNotes.get(time);
    time.hidden = !date;
    note.hidden = true;
    if (!date) continue;
    const milestone = new Date(date.getTime());
    milestone.setUTCDate(date.getUTCDate() + Number(time.dataset.dateOffset));
    time.dateTime = milestone.toISOString().slice(0, 10);
    time.textContent = dateFormatter.format(milestone);
    note.textContent = offNote(milestone, Number(time.dataset.dateOffset));
    note.hidden = !note.textContent;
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
  return fieldDesk.link(url);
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
      ? '선택 링크를 복사했습니다. 현장 입력값과 체크 결과는 공유되지 않습니다.'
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
  activeDrawing = '';
  for (const input of workOptions) input.checked = checked;
  showSelection();
}
selectAll.addEventListener('click', () => selectAllWork(true));
clearSelection.addEventListener('click', () => selectAllWork(false));
for (const input of workOptions) input.addEventListener('change', () => { if (['dig','pull','space','lift'].includes(input.value)) activeDrawing = ''; showSelection(); });
for (const input of stageOptions) input.addEventListener('change',showSelection);
for (const button of scheduleActions.querySelectorAll('[data-schedule-open]')) {
  button.addEventListener('click', () => {
    for (const detail of schedule.querySelectorAll('details')) {
      if (!detail.closest('[hidden]')) detail.open = button.dataset.scheduleOpen === 'true';
    }
  });
}
// 다른 작업으로 넘어갈 때 앞 작업의 체크를 그대로 이어 쓰지 않게 알린다. 일정만 미룬 것이면 그대로 쓴다.
let datedFor = '';
workDate.addEventListener('focus', () => { datedFor = workDate.value; });
workDate.addEventListener('change', () => {
  const before = datedFor;
  datedFor = workDate.value;
  const count = checks.filter(input => input.checked).length;
  if (!before || !workDate.value || before === workDate.value || !count || heldIsCurrent) return;
  showNote(`작업예정일을 바꿨습니다. 체크 ${count}건은 앞 일정에서 표시한 것입니다. 다른 작업이면 새로 시작하세요.`, '체크 새로 시작');
  noteAction = () => clearChecks({ ...currentChecks(), date: before });
});
workDate.addEventListener('input', () => {
  showScheduleDates();
  saveChecks();
  shareField.hidden = true;
  shareFeedback.textContent = '';
});
for (const input of checks) input.addEventListener('change', () => { updateChecklist(); saveChecks(input); updateChecklist(); });
resetButton.addEventListener('click', () => {
  clearChecks(currentChecks());
});
for (const button of document.querySelectorAll('[data-print-brief]')) button.addEventListener('click', printBrief);
for (const button of document.querySelectorAll('#print-site, #print-top')) {
  button.addEventListener('click', () => {if(!fieldDesk.print())window.print();});
}
document.querySelector('.head-actions').hidden = false;

// 현장에 들고 갈 1~2쪽 요약. 항목 제목과 지켜야 할 수치만 싣는다.
const briefLimits = [
  ['space', '적정공기', '산소 18% 이상 23.5% 미만 · CO₂ 1.5% 미만 · CO 30 ppm 미만 · H₂S 10 ppm 미만 · 가연성가스 폭발하한 10% 미만. 유해가스는 최고치, 산소는 모든 지점으로 판정'],
  ['space', '환기', '작업 전 30분 이상이면서 체적의 10배 이상 급기, 작업 중 시간당 20회 이상 연속 환기'],
  ['space', '감시인·허가', '출입구 외부 전담(겸직 금지), 최대 1~2시간 간격 확인. 허가는 당일 1회·최대 12시간, 사전 작성 금지. 이상 시 119 신고'],
  ['pull', '허용장력', '허용장력표에서 케이블 규격과 함께 당기는 가닥 수에 맞는 값을 적고, 초과 시 즉시 중지. 포설 중 맨홀·전력구 무인'],
  ['pull', '드럼 무게', '한 가닥 300 m 케이블만 TR 325(Cu) 1,689 kg · AL 400 1,071 kg · TR 60(Cu) 489 kg · AL 95 435 kg. 150 m는 절반. 빈 드럼을 더하고 드럼 표지 값을 우선'],
  ['dig', '파형관 롤', '175·200 mm 30 m, 150 mm 40 m, 125 mm 50 m, 100 mm 60 m. 납품서로 확인'],
  ['lift', '인양', '수평각 30° 미만이면 인양 보류·재검토, 정격 초과 금지, 하부·선회반경 출입 금지'],
  ['lift dig pull', '차량 고정', '고임목 275×185×200 mm 이상, 아웃트리거는 2인 1조로 조작하고 받침판 전면 접지·수평 확인'],
  ['dig', '굴착', '기울기·흙막이는 서면 통보값과 허가조건을 확인하기 전 착수 금지. 연약·특수 토질 수직굴착 금지, 단부 적치 금지'],
  ['electric', '전기', '개폐기 조작 → 검전 → 접지 → 완료 보고 → 본 작업. 완료 보고 전 본 작업 금지'],
  ['traffic', '교통', '차량·보행자 동선 분리, 교통신호수 겸직 금지, 일방향 차단 시 시·종점에 배치'],
];
function printBrief() {
  const escape = text => text.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const selected = new Set(workOptions.filter(input => input.checked).map(input => input.value));
  const limits = briefLimits.filter(([work]) => workTypes(work).some(type => selected.has(type)));
  const groups = scheduleRows.filter(row => !row.hidden).map(row => {
    const shown = [...row.querySelectorAll('.schedule-item')].filter(item => !item.hidden);
    const joint = shown.filter(item => item.dataset.kind === '3');
    const items = shown.filter(item => item.dataset.kind !== '3').map(item => {
      const name = item.querySelector('.item-name').cloneNode(true);
      const major = !!name.querySelector('.critical');
      name.querySelectorAll('.critical, .ref-code').forEach(part => part.remove());
      return '<li>' + (item.querySelector('input').checked ? '☑' : '□') + ' ' + (major ? '<b>★</b> ' : '') + escape(name.textContent.trim()) + '</li>';
    });
    if (joint.length) {
      const names = joint.map(item => item.querySelector('.item-name').firstChild.textContent.trim()).join(', ');
      items.push('<li>' + (joint.every(item => item.querySelector('input').checked) ? '☑' : '□') + ' 동시작업 조정: ' + escape(names) + '</li>');
    }
    if (!items.length) return '';
    const time = row.querySelector('time');
    const when = time && !time.hidden ? ' <span>' + escape(time.textContent) + (offNotes.get(time).hidden ? '' : ' · ' + escape(offNotes.get(time).textContent)) + '</span>' : '';
    return '<section><h3>' + escape(row.querySelector('h4').textContent.trim().replace(/\s+/g, ' ')) + when + '</h3><ul>' + items.join('') + '</ul></section>';
  }).join('');
  fieldDesk.printOnly('<div class="brief"><h1>지중공사 안전 확인 요약<small>' + escape(scope.textContent) + (dateLabel.textContent ? ' · ' + escape(dateLabel.textContent) : '') + '</small></h1>' +
    '<p class="brief-line">공사명　　　　　　　　　　　　　　　　　　　　확인자　　　　　　　　　　　　확인일　　　　　　　　</p>' +
    (limits.length ? '<dl class="brief-limits">' + limits.map(([, label, text]) => '<div><dt>' + label + '</dt><dd>' + text + '</dd></div>').join('') + '</dl>' : '') +
    '<div class="brief-list">' + groups + '</div><p>★ 중요. 세부 내용과 근거는 전체 인쇄본이나 화면에서 확인합니다.</p></div>', '지중공사 안전 확인 요약');
}

let openedForPrint = [];
window.addEventListener('beforeprint', () => {
  if (fieldDesk.print(true)) return;
  if (openedForPrint.length) return;
  openedForPrint = [...document.querySelectorAll('details:not([open])')].filter(detail => !detail.closest('[hidden]') && !detail.closest('#materials:not([open])'));
  for (const detail of openedForPrint) detail.open = true;
});
window.addEventListener('afterprint', () => {
  for (const detail of openedForPrint) detail.open = false;
  openedForPrint = [];
});

// Field records stay on this device. Only the active tab and public filters go in links.
const fieldDesk = (() => {
  const el = id => document.getElementById(id);
  const safe = value => String(value ?? '').replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const fmt = v => Number.isFinite(v) ? v.toLocaleString('ko-KR',{maximumFractionDigits:3}) : '—';
  const inputNum = (s,zero=false) => {
    const v=Number(s);
    return /^\d+(?:\.\d{1,4})?$/.test(s ?? '') && (zero?v>=0:v>0) && v<=1e8 ? v : null;
  };
  const options = (obj,current) => Object.entries(obj).map(([k,label])=>'<option value="'+safe(k)+'"'+(current===k?' selected':'')+'>'+safe(label)+'</option>').join('');
  const switches = (map,current,attr) => Object.entries(map).map(([key,label])=>'<button type="button" '+attr+'="'+key+'" aria-pressed="'+(current===key)+'">'+label+'</button>').join('');
  const jobs={pipe:'나선형 파형관',drum:'케이블 드럼',body:'맨홀 본체',straight:'PE 직관'};
  const modes={ '':'치구 선택',beam:'중앙 1점 인양빔',spread:'상부 2줄 스프레더',other:'그 외 · 별도 검토' };
  const methodText={
    pipe:'한 롤 전체를 받치고 끝단을 구속하는 승인 지지구를 가정합니다. 포장띠에 걸지 않습니다. 이 모델은 지지구 상부 두 점에 대칭 직선 두 줄을 연결한 경우만 비교합니다.',
    straight:'단관은 제조사가 허용한 두 위치에 같은 길이의 벨트를 겁니다. 관의 구름·밀림, 조임부와 모서리를 확인하세요. 묶음이나 장척·접합관은 지지계획을 따로 검토합니다.',
    drum:'드럼은 세워서 한 통씩 운반합니다. 지정 와이어 걸이 또는 정격 인양축을 사용하고 측판 압박·축 이탈·권선 손상·편권을 확인합니다. 고임목과 안착·제동을 확인한 뒤 인양구를 풉니다.',
    body:'제작도상 지정 4점과 호환 클러치를 모두 확인합니다. 인양 시 강도, 균열, 앵커 허용 방향과 편심을 검토합니다. 하부와 굴착부를 비우고 안정된 안착 뒤 해체합니다.'
  };
  let current='pipe', view='safety', printing=false;
  const plans={pipe:{},drum:{},body:{},straight:{}};
  const form=el('lp-body');
  let fields=[];
  const state=()=>plans[current];
  // Inputs offered by the example library never supply actual inspection results or personnel.
  const refs={
    elp:'https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=20240425941&bidPbancOrd=000&fileSeq=24&fileType=&prcmBsneSeCd=07#page=13',
    duct:'http://www.shem.co.kr/theme/shem/ko/page.prod4.php',
    pin:'https://www.greenpin.com/en/product/green-pinr-bow-shackle-bn',
    web:'https://www.osha.gov/safe-sling-use/synth-web',
    layout:'https://www.hse.gov.uk/work-equipment-machinery/planning-organising-lifting-operations.htm',
    rule:'https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1028542967',
    risks:'https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=121124853&gubun=#page=3'
  };
  const sourceLink=(k,s)=>'<a target="_blank" rel="noopener noreferrer" href="'+safe(refs[k])+'">'+s+' ↗</a>';
  // Selected examples from a published ELP schedule. Length and unit mass belong to that schedule only.
  const rolls=[[175,30,3],[200,30,3.2],[150,50,1.6],[125,50,1.2],[100,100,.8],[80,100,.6]];
  // 관급 규격 롤: 호칭 mm, 한 롤 m, kg/m. 자재 제원표와 같은 값을 쓴다.
  const ducts=[[175,30,3.7],[200,30,4.6],[150,40,2.6],[125,50,2.1],[100,60,1.45]];
  // 케이블: 종류, 규격, kg/m(비교한 제조사 중 무거운 값), 빈 드럼 어림 kg, 외폭·하부 줄 간격 mm.
  const cables=[
    ['TR CNCE-W','325㎟ 구리',5.63,400,1100,1250],['TR CNCE-W/AL','400㎟ 알루미늄',3.57,400,1100,1250],
    ['TR CNCE-W','60㎟ 구리',1.63,200,900,1050],['TR CNCE-W/AL','95㎟ 알루미늄',1.45,200,900,1050],
    ['FR CNCO-W','325㎟ 구리',5.19,400,1100,1250],['FR CNCO-W/AL','400㎟ 알루미늄',3.37,400,1100,1250],
    ['FR CNCO-W','60㎟ 구리',1.6,200,900,1050],['FR CNCO-W/AL','95㎟ 알루미늄',1.3,200,900,1050]
  ];
  const kgUp=v=>Math.ceil(v-1e-6);
  const reels=cables.flatMap(([kind,size,per,tare,width,span])=>[300,150].map(len=>{
    const cable=kgUp(per*len),name=kind+' '+size+' · '+len+' m';
    return {name,cable,total:cable+tare,sku:kind+' '+size.split(' ')[0]+' · '+len+' m · 번호 기입 필요',tare,width:String(width),span:String(span),
      calc:per+' kg/m × '+len+' m = '+fmt(cable)+' kg · 빈 드럼 '+tare+' kg은 어림값',group:kind.slice(0,2)==='TR'?'TR · 수트리 억제형':'FR · 난연형'};
  }));
  const pinTable=[['10',11,1],['11',13,1.5],['13',16,2],['16',19,3.25],['19',22,4.75],['22',25,6.5],['25',28,8.5]];
  const pinData=([id,diameter,wll])=>({shackleId:'GPGHMB'+id+' · 핀 '+diameter+' mm',shackle:String(wll)});
  const gearPins=pinTable.map(row=>{const d=pinData(row);return [d.shackleId+' · '+d.shackle+' t',d];});
  const noteSets={
    pipe:{land:'이탈 방지 거치대',shape:'코일 1롤 · 중심 확인 후 전체 지지·끝단 구속',order:'구획 → 전용 지지구·끝단 구속 확인 → 시험 인양 → 이동 → 거치·구름 방지 후 해체',protect:'포장띠에 걸지 않고 풀림 방향을 비운다. 거치대 지지와 구속 상태를 확인한다.',falling:'포장띠 파단·풀림 / 지지구 허용 방향과 전체 구속 확인, 하부 출입 금지'},
    drum:{land:'제동장치가 있는 포설대',shape:'드럼 1통 · 편권 확인, 세워 고임·제동',order:'차량·드럼 고임 → 축·이탈방지 확인 → 시험 인양 → 이동 → 포설대 고정·제동 후 해체',protect:'측판 압박과 축 밀림을 감시한다. 굴림 경로를 비우고 포설과 동시 작업하지 않는다.',falling:'축 이탈·측판 손상 / 양끝 잠금과 수직 줄 간격 확인, 하부 출입 금지'},
    body:{land:'굴착부 바닥 기초',shape:'조립식 본체 1개 · 제작도 중심과 지지면 대조',order:'기초·흙막이 점검 → 전원 퇴거 → 지정 4점 잠금 → 시험 인양 → 하강 → 안정 확인 후 해체',protect:'앵커·클러치 적합성과 인양 시 강도를 대조한다. 굴착부 안과 하강 경로를 비운다.',falling:'앵커 이탈 / 제작도 4점·균열·잠금 확인, 굴착부와 하부 출입 금지'},
    straight:{land:'고임목을 댄 받침대',shape:'직관 1본 · 무게중심 표시 후 양측 지지·구름 방지',order:'구획 → 받침대·고임목 준비 → 지정 위치 체결 → 시험 인양 → 이동 → 고정 후 해체',protect:'끝단 회전 범위를 비우고 관의 밀림과 눌림을 감시한다. 안착 후 고임을 확인한다.',falling:'관 밀림 / 체결 위치와 걸이별 감하 확인, 하부 출입 금지'}
  };
  const hazards={fall:'적재함·굴착 단부 추락 / 승강설비·난간 설치 및 단부 접근 통제',falling:'연결구 이탈 / 훅 해지장치·핀 잠금과 손상 확인, 하부 출입 통제',tip:'장비 전도 / 지내력·지지반력·받침 면적·수평과 인출 폭 대조',pinch:'안착 중 끼임 / 손발 진입 금지, 안전 위치에서 유도 후 안정 확인',collapse:'굴착부·적치물 붕괴 / 흙막이·이격·상재하중과 받침 상태 확인'};
  const riskLabels={fall:'추락',falling:'낙하',tip:'전도',pinch:'협착',collapse:'붕괴'};
  const commonText={...hazards,comms:'지정 신호수 무전 · 통신 두절 시 정지',stop:'풍속 한계 초과·침하·쏠림·신호 두절 시 정지, 위험구역 통제·대피·보고 후 원인 제거 및 재승인',hazard:'가공선·굴착단·차량 통행 및 타 작업 간섭 확인',guard:'선회 구역 구획 · 신호수는 하중 경로 밖 시야 확보 지점',route:'A에서 시험 인양 후 경로를 비우고 B에 안착. 경유점별 반경·이격 대조'};
  const routeOptions=[
    ['운반차 → 안착점 · 시계 125°',{pick:'운반차 적재함',axis:'도로 북측',pickR:'5',pickAz:'300',landAz:'65',turn:'cw'}],
    ['야적장 → 안착점 · 반시계 90°',{pick:'야적장 받침대',axis:'도로 북측',pickR:'4',pickAz:'90',landAz:'0',turn:'ccw'}],
    ['하차장 → 안착점 · 같은 방향',{pick:'하차장',axis:'도로 북측',pickR:'4',pickAz:'90',landAz:'90',turn:'radial'}]
  ];
  const chartExamples=[
    ['A · 붐 12 m / 반경 7 m / 1,500 kg',{boom:'12',radius:'7',chartRadius:'7',capacity:'1500',hook:'100'}],
    ['B · 붐 16 m / 반경 8 m / 3,500 kg',{boom:'16',radius:'8',chartRadius:'8',capacity:'3500',hook:'180'}],
    ['C · 붐 18 m / 반경 9 m / 5,000 kg',{boom:'18',radius:'9',chartRadius:'9',capacity:'5000',hook:'200'}]
  ];
  const templateList={
    // 저장본이 색인을 쓰므로 지난 예시는 자리를 지키고 목록에서만 뺀다.
    pipe:[...rolls.map(([size,len,per])=>['ELP '+size+' · '+len+' m / 관만 약 '+fmt(len*per)+' kg',{unit:String(len*per),sku:'ELP '+size+' · '+len+' m · 롤 치수 실측 필요',calc:per+' kg/m × '+len+' m · 관만 계산, 부속·포장 제외',ref:'elp'},'past']),
      ['C-01 · 한 롤 250 kg / 계산 연습',{unit:'250',sku:'C-01 · 한 롤 250 kg 가정'},'past'],
      ...ducts.map(([size,len,per])=>['파형관 '+size+' mm · '+len+' m / 관만 '+kgUp(len*per)+' kg',{unit:String(kgUp(len*per)),sku:'파형관 '+size+' mm · '+len+' m · 롤 치수 실측 필요',calc:per+' kg/m × '+len+' m · 최소 두께 기준 관만 계산, 부속·포장 제외',ref:'duct'}])],
    drum:[['D-07 · 2,000 kg / 중앙 인양빔',{weightMode:'sum',cable:'1600',tare:'400',mode:'beam',sku:'D-07 · 케이블 200 m + 빈 드럼'},'past'],
      ['D-08 · 2,000 kg / 스프레더',{weightMode:'gross',gross:'2000',mode:'spread',sku:'D-08 · 드럼 포함 총중량',angleType:'h',angle:'60',topWire:'3',topSide:'3.25',topId:'상부 2줄 · 샤클 각 1개'},'past'],
      ...reels.map(r=>[r.name+' · 총 '+fmt(r.total)+' kg',{weightMode:'sum',cable:String(r.cable),tare:String(r.tare),mode:'beam',sku:r.sku,width:r.width,span:r.span,calc:r.calc},r.group]),
      ...reels.slice(0,1).map(r=>['스프레더 · '+r.name+' · 총 '+fmt(r.total)+' kg',{weightMode:'gross',gross:String(r.total),mode:'spread',sku:r.sku,width:r.width,span:r.span,calc:r.calc,angleType:'h',angle:'60',topWire:'3',topSide:'3.25',topId:'상부 2줄 · 샤클 각 1개'},'다른 치구'])],
    body:[['M-03 · 본체 3,200 kg / 지정 4점',{part:'3200',sku:'M-03 · 조립식 본체',angleType:'v',angle:'30',maxLeg:'2400',maxTop:'4100'}],
      ['본체 3,200 kg / 검토서 직접 입력',{part:'3200',sku:'조립식 본체 · 상판 제외',angleType:'h',angle:'60'}]],
    straight:[['P-01 · 6 m / 300 kg · 초크',{hitch:'choke',unit:'300',sku:'PE 직관 · 외경 400 mm × 6 m'}],
      ['직관 1본 · 전용 지지구 / 자중 별도',{hitch:'straight',unit:'300',sku:'PE 직관 · 길이 6 m',lower:''}]]
  };
  const firstTemplate=job=>String(templateList[job].findIndex(t=>t[2]!=='past'));
  const openTemplates=job=>templateList[job].map((t,i)=>t[2]==='past'?'':String(i)).filter(Boolean);
  const metal={sling:'3',effective:'3',...pinData(pinTable[3])};
  const strap={slingId:'슬링벨트 2개 · 동일 길이',sling:'1',effective:'0.8',...pinData(pinTable[0]),master:'2',assembly:'1',lower:'10',upper:'10',angleType:'h',angle:'60'};
  const setup={
    pipe:{...strap,carrier:'50',carrierCap:'0.5',hitch:'straight'},
    straight:{...strap,qty:'1'},
    drum:{...metal,slingId:'하부 와이어로프 2줄',point:'shaft',axle:'80',beam:'200',width:'1350',span:'1500',lower:'20',upper:'20',shaftCap:'3',beamCap:'3',master:'4.75',assembly:'3'},
    body:{...metal,slingId:'4줄 인양 세트',anchorCap:'3',clutchCap:'3',lower:'80',upper:'20',master:'5',assembly:'5'}
  };
  const meta=new WeakMap();
  function draft(){
    if(!meta.has(state()))meta.set(state(),{id:'manual',pending:new Set()});
    return meta.get(state());
  }
  function fromTemplate(id,keep={}){
    const job=current, textOnly=id==='text',manual=id==='manual';
    const data=manual?{}:{...commonText,...noteSets[job]};
    const record={id,pending:new Set(),touched:false};
    if(!manual&&!textOnly){
      const chart=chartExamples[job==='body'?2:job==='drum'?1:0][1];
      const {calc,ref,...item}=templateList[job][Number(id)][1];
      Object.assign(data,{name:'지중 배전공사 · '+jobs[job]+' 인양',machine:'이동식크레인',support:'아웃트리거 전개',direction:'axial',extra:'0',...routeOptions[0][1],landR:chart.radius,...chart,...setup[job],...item});
      record.pending=new Set(Object.keys(data));
    }else if(textOnly)record.pending=new Set(Object.keys(data));
    for(const [k,v] of Object.entries(keep))if(v){data[k]=v;record.pending.delete(k);}
    meta.set(data,record);
    return data;
  }
  const stampKeys=['name','date','place','firm','manager','driver','signal','guide','writer','reviewer'];
  const extras=['firm','team','comms','speed','shape','machine','license','insurance','inspection','safety','distance','wind','slingCheck','rigEnd',...Object.keys(hazards)];
  const suggested={
    name:['지중 배전간선 설치공사','지중 배전설비 이설공사','지중 배전설비 보수공사'],place:['자재 반입구 · 오전','야적장 · 오후','맨홀 설치구간 · 주간'],
    machine:['이동식크레인','카고크레인','타이어식 이동식크레인','크롤러크레인','소형 이동식크레인'],
    support:['아웃트리거 전개','부분 인출 · 폭과 방향 기입','무한궤도식 · 지지면 기입'],
    boom:[10,12,14,16,18,20,24,28,32.5],radius:[3,4,5,6,7,8,9,10,12,14,16,18,20],
    angle:[30,35,40,45,50,55,60,65,70,75,80],lower:[0,5,10,20,30,50,80,100],upper:[0,5,10,20,30,50],hook:[50,80,100,150,180,200,250,300],extra:[0,10,20,50,100],
    cable:reels.map(r=>[r.cable,fmt(r.cable)+' kg · '+r.name]),tare:[175,200,280,380,400,500,600],gross:[500,700,1000,1500,2000,2100,2500,3000],part:[2000,2500,3000,3200,4000,4500,5000],
    axle:[40,60,80,100,120],beam:[100,150,200,250,300],width:[900,1000,1100,1200,1350,1500],span:[1050,1150,1250,1400,1500,1600,1800],
    carrier:[20,30,40,50,60,80,100],carrierCap:[0.5,1,1.5,2],sling:[0.5,1,1.5,2,3,4,5,6,8,10],shackle:pinTable.map(row=>row[2]),pickAz:[0,45,90,135,180,225,270,300,315],
    rigEnd:['압축 고정','아이스플라이싱','소켓 고정','벨트 양단 아이','해당 없음'],comms:['지정 신호수 무전 · 통신 두절 시 정지','정해진 수신호 · 시야 차단 시 정지'],
    pick:['운반차 적재함','야적장 받침대','가설 적치장'],land:Object.values(noteSets).map(x=>x.land),axis:['도로 북측','진입구 방향','측점 증가 방향'],
    slingId:['와이어로프 슬링','벨트 슬링','체인 슬링'],guard:['방책·통제선 밖 신호 위치','통행 우회로 바깥 신호 위치'],
    hazard:['가공전선 접근','굴착부 단부와 지중 매설물','보행자·차량 통행 간섭','동시 작업·선회 간섭']
  };
  for(const k of ['chartRadius','pickR','landR'])suggested[k]=suggested.radius;
  for(const k of ['master','assembly','topWire','shaftCap','beamCap','anchorCap','clutchCap'])suggested[k]=suggested.sling;
  suggested.landAz=suggested.pickAz;
  suggested.topSide=suggested.shackle;
  function comboValues(k){
    if(k==='slingId')return ['pipe','straight'].includes(current)?['벨트 슬링 · 2개','섬유 슬링벨트 · 양단 아이']:current==='drum'?['하부 와이어로프 2줄']:['4줄 인양 세트','와이어로프 슬링 4줄','체인 슬링 4줄'];
    if(k==='unit')return current==='pipe'?[...ducts.map(([size,len,per])=>[kgUp(len*per),kgUp(len*per)+' kg · '+size+' mm '+len+' m']),150,200,250,300]:[100,150,200,250,300,400];
    if(k==='angle'&&state().angleType==='a')return [30,45,60,75,90,105,120];
    if(k==='angle'&&state().angleType==='v')return [10,15,20,25,30,35,40,45,50,55,60];
    return suggested[k];
  }
  let showing=false;
  const exampleBox=el('lp-example');
  const groups={crane:['연습 전용',chartExamples],pin:['샤클 규격표',gearPins],path:['동선 예시',routeOptions]};
  function library(key){
    const [label,choices]=groups[key];
    return '<div class="lp-library"><label>'+label+'<select data-library="'+key+'" id="lp-lib-'+key+'"><option value="">'+(key==='pin'?'Green Pin BN 선택':'묶음 선택 · 가상값')+'</option>'+
      choices.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label>'+
      (key==='pin'?sourceLink('pin','제조사 표'):'<span>'+(key==='crane'?'가상 장비로 전환':'A 위치·반경·방위와 B 방위만 교체')+'</span>')+'</div>';
  }
  const transferKeys=[...stampKeys,'machine','crane'];
  function transferable(job){
    const src=plans[job],record=meta.get(src);
    if(!record?.touched)return [];
    return transferKeys.filter(k=>src[k]&&!record.pending.has(k)&&(!state()[k]||draft().pending.has(k)));
  }
  const carry=el('lp-carry');
  function candidates(){
    const names=Object.keys(jobs).filter(job=>job!==current&&transferable(job).length);
    carry.hidden=!names.length;
    carry.innerHTML='<option value="">공통정보 가져오기</option>'+names.map(j=>'<option value="'+j+'">'+jobs[j]+' · '+transferable(j).length+'칸</option>').join('');
  }
  carry.onchange=()=>{
    const job=carry.value;carry.value='';
    if(!Object.hasOwn(jobs,job)||job===current)return;
    readPlan();
    const keys=transferable(job);
    if(!keys.length)return;
    const summary=keys.map(k=>fields.find(f=>f.key===k).label+'  '+plans[job][k]).join('\n');
    if(!window.confirm(jobs[job]+'의 공통정보를 빈칸과 예시 칸에만 복사할까요?\n'+summary+'\n담당자 지정과 장비 조건은 다시 확인하세요.'))return;
    if(keys.includes('machine')||keys.includes('crane')){
      const unconfirmed=['chartRadius','capacity','hook','extra','boom','support','chart'];
      if(unconfirmed.some(k=>state()[k]&&!draft().pending.has(k))) {
        if(!window.confirm('장비 정보를 가져오면 현재 품목의 붐·지지·정격표·훅과 공제량을 비웁니다. 계속할까요?'))return;
      }
      for(const k of unconfirmed){delete state()[k];draft().pending.delete(k);}
    }
    for(const k of keys){state()[k]=plans[job][k];draft().pending.delete(k);}
    if(keys.includes('crane')||keys.includes('machine')){
      state().chartOk='';state().dynamic='';
    }
    draft().touched=true;renderPlan();
  };
  function initialSelect(){
    const record=draft();
    const shown=templateList[current].map(([t,,group],i)=>({t,group,i:String(i)})).filter(x=>x.group!=='past'||x.i===record.id);
    exampleBox.innerHTML=[...new Set(shown.map(x=>x.group))].map(group=>{
      const list=shown.filter(x=>x.group===group).map(x=>'<option value="'+x.i+'">'+x.t+'</option>').join('');
      return group&&group!=='past'?'<optgroup label="'+group+'">'+list+'</optgroup>':list;
    }).join('')+
      '<option value="text">현장 작성 · 문구만 사용</option><option value="manual">직접 작성 · 빈 양식</option>';
    exampleBox.value=record.id;
    if(record.id==='manual'&&record.touched)exampleBox.selectedOptions[0].textContent='직접 작성 · 편집 중';
    const item=templateList[current][Number(record.id)]?.[1];
    el('lp-origin').innerHTML='<strong id="lp-origin-tag"></strong> '+
      (item?.calc?(item.ref?sourceLink(item.ref,'파형관 규격표')+' ':'')+item.calc+(current==='drum'?'. 드럼 표지의 실중량·총중량으로 바꾸세요. ':' · 실중량으로 교체하세요. '):'')+
      (['drum','pipe'].includes(current)?'<a href="#materials">자재 제원표</a> ':'')+
      '<span>노란 칸은 예시입니다. 명판·제원표·실측값과 대조하세요.</span>';
  }
  function pendingFields(){
    return fields.filter(x=>state()[x.key]&&draft().pending.has(x.key));
  }
  function syncMark(){
    candidates();
    const count=pendingFields().length;
    el('lp-origin-tag').textContent=count?'예시 '+count+'칸 · 현장 사용 전 확인':'현장 작성 · 승인 별도';
    el('lp-origin-tag').classList.toggle('none',!count);
    for(const {key} of fields){
      const box=el('lp-'+key);
      box.closest('.df').classList.toggle('example-value',!!box.value&&draft().pending.has(key));
    }
    const missing=fields.filter(f=>!state()[f.key]).length;
    el('lp-next').textContent=missing?'미작성 '+missing+'칸 ↓':count?'예시 확인 ↓':'입력 검토 ↓';
    for(const btn of form.querySelectorAll('[data-confirm-set]')){
      const n=[...btn.closest('.df-sec').querySelectorAll('.example-value')].length;
      btn.hidden=!n;
      btn.textContent='예시 '+n+'칸 대조';
    }
  }
  function setSheet(show){
    if(showing!==show){shareField.hidden=true;shareFeedback.textContent='';}
    showing=show;
    const wrap=el('lp-pages'),btn=el('lp-doc');
    wrap.hidden=!show;form.hidden=show;
    if(show)wrap.innerHTML=standard(evaluate(),'preview');
    else wrap.replaceChildren();
    btn.textContent=show?'입력 화면으로':'표준계획서 보기';
    btn.setAttribute('aria-expanded',String(show));
    el('lp-jump').hidden=show;
  }
  function openInput(k){
    if(showing)setSheet(false);
    const box=el('lp-'+k);
    if(!box)return;
    box.focus({preventScroll:true});
    box.scrollIntoView({block:'center',behavior:'instant'});
  }
  function usePreset(id) {
    readPlan();
    if(draft().touched&&Object.entries(state()).some(([k,v])=>v&&!stampKeys.includes(k))&&
      !window.confirm('현재 품목의 제원·동선·검토 내용이 교체됩니다. 공사명·구간·작업일·업체와 담당자는 유지합니다. 계속할까요?')){
      exampleBox.value=draft().id;return;
    }
    const keep=Object.fromEntries(stampKeys.filter(k=>!draft().pending.has(k)).map(k=>[k,state()[k]]));
    plans[current]=fromTemplate(id,keep);
    selectJob(current);
    el('lp-message').textContent='';
  }
  exampleBox.onchange=()=>usePreset(exampleBox.value);
  el('lp-reload').onclick=()=>usePreset(exampleBox.value);
  el('lp-text').onclick=()=>usePreset('text');
  el('lp-empty').onclick=()=>{
    if(draft().touched&&!window.confirm('이 품목에 입력한 내용도 모두 지우고 빈 양식을 열까요?'))return;
    plans[current]=fromTemplate('manual');selectJob(current);setSheet(false);
  };
  el('lp-doc').onclick=()=>{readPlan();setSheet(!showing);};
  el('lp-pages').onclick=e=>{
    const target=e.target.closest('[data-edit]');
    if(target)openInput(target.dataset.edit);
  };
  el('lp-next').onclick=()=>{
    const items=fields.filter(f=>!state()[f.key]);
    openInput((items[0]||pendingFields()[0]||fields[0]).key);
  };
  form.addEventListener('click',e=>{
    const check=e.target.closest('[data-confirm-set]');
    if(check){
      const row=check.closest('.df-sec');
      const subset=pendingFields().filter(f=>row.contains(el('lp-'+f.key)));
      if(subset.some(f=>f.key==='unit')&&current==='pipe'&&(!state().proof||state().sku?.includes('실측 필요'))){
        window.alert('롤 치수와 중량 근거를 먼저 기록하고 포장·부속을 포함한 실중량으로 대조하세요.');
        openInput(!state().proof?'proof':'sku');return;
      }
      if(current==='drum'&&subset.some(f=>['cable','tare','gross'].includes(f.key))&&(!state().proof||state().sku?.includes('기입 필요'))){
        window.alert('드럼 번호와 중량 근거를 먼저 적고 드럼 표지의 실중량·총중량과 대조하세요.');
        openInput(!state().proof?'proof':'sku');return;
      }
      const lines=subset.map(f=>f.label+'  '+(typeof f.type==='object'?f.type[state()[f.key]]:state()[f.key])+' '+f.unit);
      if(!window.confirm('각 항목을 실제 근거와 대조하고 현장 조건과 일치하는 값을 확인했습니까?\n'+lines.join('\n')+'\n\n다른 값은 취소 후 직접 수정하세요. 장비·체결 확인과 승인은 별도입니다.'))return;
      for(const f of subset)draft().pending.delete(f.key);
      draft().touched=true;evaluate();
    }
  });
  form.addEventListener('change',e=>{
    if(e.target.dataset.pick){
      const key=e.target.dataset.pick,box=el('lp-'+key);
      const v=e.target.value;e.target.value='';
      if(v){
        box.value=v;
        box.dispatchEvent(new Event('input',{bubbles:true}));

        if(key==='shackle'){
          state().shackleId='';el('lp-shackleId').value='';
          delete state().sideDoc;if(el('lp-sideDoc'))el('lp-sideDoc').value='';
        }
        box.dispatchEvent(new Event('change',{bubbles:true}));
        draft().pending.add(key);
        evaluate();
      }
      box.focus({preventScroll:true});box.select();return;
    }
    const key=e.target.dataset.library;
    if(!key||e.target.value==='')return;
    const data=groups[key][1][Number(e.target.value)][1];
    e.target.value='';
    readPlan();
    const keys=Object.keys(data);
    if(key==='crane'&&(matchedCrane()||['machine','crane','chart','chartOk','capacity','support'].some(k=>state()[k]&&!draft().pending.has(k)))){
      if(!window.confirm('연습용 가상 제원으로 바꾸면 선택한 형식과 장비·지반·운전원·첨부 기록이 지워집니다. 전환할까요?'))return;
      clearEquipment();
      state().machine='이동식크레인';draft().pending.add('machine');
      state().support='아웃트리거 전개';draft().pending.add('support');
      state().extra='0';draft().pending.add('extra');
    }else if((keys.some(k=>state()[k]&&!draft().pending.has(k))||key==='pin'&&state().direction==='side')&&!window.confirm('직접 입력한 다음 항목을 교체할까요?\n'+fields.filter(f=>keys.includes(f.key)).map(f=>f.label).join(' · ')))return;
    for(const [k,v] of Object.entries(data)){
      state()[k]=v;draft().pending.add(k);
    }
    const affected=key==='pin'?['direction','sideDoc','sideAngle','remaining','cert','dynamic']:['chartOk','dynamic'];
    for(const k of affected)delete state()[k];
    draft().touched=true;
    renderPlan();el('lp-lib-'+key).focus({preventScroll:true});
  });
  function additionalFields(){
    return tx('firm','시공업체·관리책임자','업체명과 소속·성명',2)+tx('team','인원·교육·보호구','작업자, 위치, 교육 및 지급 기록',2)+
      tx('comms','신호방법·비상 연락','무전 채널·수신호·연락처',2)+tx('speed','현장 제한속도','차량 이동 조건')+tx('distance','운반 거리·높이','수평·수직 m')+
      tx('shape','형상·중심·고정 방법','무게중심 위치와 안착부',2)+tx('license','운전 자격·교육','면허 종류, 교육 이력',2)+
      tx('inspection','검사·유효기간','검사 증빙·만료일',2)+tx('insurance','보험 기간','증빙과 만료일 또는 해당 여부',2)+
      tx('safety','장비 안전장치·훅 점검','권과·과부하 방지, 비상정지, 제동, 해지장치',2)+tx('slingCheck','달기구 점검·핀 이탈 방지','표시·마모·점검일·핀 잠금 상태',2)+
      tx('wind','풍속 한계·중지 근거','현장 기준 및 장비 지침 비교',2)+tx('rigEnd','단말 이음·가공 근거','형식과 효율 적용 근거',2);
  }
  function prevention(){
    return Object.entries(riskLabels).map(([k,label])=>tx(k,label+' 위험·예방대책',hazards[k],4)).join('');
  }
  // Angle geometry is an optional independent cross-check, not a capacity table.
  function anglePanel(){
    const cells=[['leftL','왼쪽 줄 길이'],['leftD','왼쪽 수평거리'],['rightL','오른쪽 줄 길이'],['rightD','오른쪽 수평거리']];
    return '<details class="lp-angle-help"><summary>줄 길이·체결 거리로 좌우 각도 확인</summary><p>훅 수직선에서 각 체결점까지의 수평거리와 유효 줄 길이를 m로 입력합니다. 높이·편심은 현장 검토가 필요합니다.</p><div class="df-grid">'+
      cells.map(([k,label])=>'<label class="df"><span>'+label+' (m)</span><input data-leg="'+k+'" inputmode="decimal" maxlength="14"></label>').join('')+
      '</div><output id="lp-angle-result">양쪽 치수를 입력하세요.</output> <button class="button" id="lp-take-angle" type="button" disabled>대칭 수평각 적용</button></details>';
  }
  function geometryCheck(){
    const box=el('lp-angle-result');
    if(!box)return;
    const [l,a,r,b]=[...form.querySelectorAll('[data-leg]')].map(x=>inputNum(x.value));
    const button=el('lp-take-angle');
    button.disabled=true;
    box.dataset.hold=[...form.querySelectorAll('[data-leg]')].some(x=>x.value)?'yes':'no';
    if(!l||!a||!r||!b||a>=l||b>=r){box.textContent='각 수평거리는 0보다 크고 줄 길이보다 작아야 합니다.';return;}
    const one=Math.acos(a/l)*180/Math.PI,two=Math.acos(b/r)*180/Math.PI;
    const equal=l===r&&a===b;
    const ok=equal&&one>=30&&one<90&&Number(one.toFixed(4))<90;
    box.textContent='왼쪽 '+fmt(one)+'° · 오른쪽 '+fmt(two)+'° · 벌림 '+fmt(180-one-two)+'°'+
      (!equal?' · 좌우 치수가 다릅니다. 하중 분담과 무게중심은 별도 검토하세요.':ok?' · 대칭 가정':' · 계산 범위 밖');
    box.dataset.hold=ok?'no':'yes';
    button.disabled=!ok;button.dataset.value=String(Number(one.toFixed(4)));
  }
  form.addEventListener('input',e=>{
    if(!e.target.dataset.leg)return;
    geometryCheck();
    const bad=el('lp-angle-result').dataset.hold==='yes';
    state().balance=bad?'no':'';el('lp-balance').value=state().balance;
    state().angle='';el('lp-angle').value='';
    draft().touched=true;
    state().cert='';el('lp-cert').value='';
    state().dynamic='';el('lp-dynamic').value='';
    evaluate();
  });
  form.addEventListener('click',e=>{
    if(e.target.id!=='lp-take-angle'||e.target.disabled)return;
    state().angleType='h';state().angle=e.target.dataset.value;
    draft().pending.delete('angleType');draft().pending.delete('angle');
    draft().touched=true;renderPlan();openInput('angle');
  });
  function f(key,label,unit='',type='n',hint='',wide=1) {
    const v=state()[key]??'';
    fields.push({key,label,unit,type});
    const list=key==='machine'&&matchedCrane()?null:comboValues(key);
    const a=' id="lp-'+key+'" data-lp="'+key+'" autocomplete="off"';
    const box=typeof type==='object' ? '<select'+a+'>'+options(type,v)+'</select>'
      : type==='memo'? '<textarea'+a+' maxlength="800" rows="2" placeholder="'+safe(hint)+'">'+safe(v)+'</textarea>'
      : '<input'+a+(key==='machine'&&matchedCrane()?' readonly title="실제 장비 형식 선택에서 변경하세요"':'')+' type="'+(type==='date'?'date':'text')+'" '+(type==='n'||type==='z'?'inputmode="decimal" maxlength="14"':'maxlength="160"')+' value="'+safe(v)+'" placeholder="'+safe(hint || (type==='z'?'없으면 0':''))+'">';
    const menu=list?'<select class="lp-choices" data-pick="'+key+'" aria-label="'+safe(label)+' 예시 선택"><option value="">직접 입력</option>'+list.map(v=>Array.isArray(v)?v:[v,v+(unit?' '+unit:'')]).map(([v,t])=>'<option value="'+safe(v)+'">'+safe(t)+'</option>').join('')+'</select>':'';
    return '<div class="df span-'+wide+'"><label for="lp-'+key+'">'+label+(unit?'<small>'+unit+'</small>':'')+'</label>'+(menu?'<div class="lp-combo">'+box+menu+'</div>':box)+'</div>';
  }
  const tx=(key,label,hint='',wide=1)=>f(key,label,'','text',hint,wide);
  const memo=(key,label,hint)=>f(key,label,'','memo',hint,2);
  const sel=(key,label,list,wide=1)=>f(key,label,'',list,'',wide);
  const kg=(key,label,zero=false)=>f(key,label,'kg',zero?'z':'n');
  const cap=(key,label)=>f(key,label,'t');
  const chunk=(number,title,body,note='')=>'<section class="df-sec"><h3><small>'+number+'</small>'+title+'</h3><div class="df-grid">'+body+'</div>'+(note?'<p>'+note+'</p>':'')+'</section>';
  const statusChoices={'':'미확인',yes:'일치 확인',no:'불일치 · 보류'};
  // Replacing a focused field can emit a late change from the old form.
  let renderingPlan=false;
  function renderPlan(){
    renderingPlan=true;
    try{renderPlanFields();}finally{renderingPlan=false;}
  }
  function renderPlanFields() {
    const d=state(),dr=current==='drum',mh=current==='body',roll=current==='pipe',sp=dr&&d.mode==='spread';
    fields=[];initialSelect();
    el('lp-types').innerHTML=switches(jobs,current,'data-job');
    let object = tx('name','공사명','현장명',2)+tx('place','작업 구간·시간','위치, 시각')+f('date','작업일','','date')+
      tx('sku',dr?'드럼 번호·규격':mh?'맨홀 형식·부재 번호':roll?'관경·길이·롤 외경·폭':'관종·외경·길이','현물 식별',2)+tx('proof','중량 근거','명판·자재표·제작도 번호',2);
    if(dr) {
      object+=sel('weightMode','한 통 중량 기준',{'':'산정 방식 선택',gross:'실측·명판 총중량',sum:'케이블 + 빈 드럼'},2);
      if(d.weightMode==='sum')object+=kg('cable','케이블 중량')+kg('tare','빈 드럼 자중');
      if(d.weightMode==='gross')object+=f('gross','케이블 포함 총중량','kg','n','자중 포함',2);
      object+=sel('mode','드럼 운반용 치구',modes,2)+sel('point','드럼 연결부',{'':'체결부 선택',shaft:'전용 관통축',lug:'제작사 지정 걸이',other:'기타 · 미확인'},2);
      object+=kg('axle','축·걸이 추가 자중',true)+kg('beam','빔 자체 중량')+f('width','드럼 외폭','mm')+f('span','하부 두 줄 중심 간격','mm');
    } else if(mh) object+=kg('part','본체 1개 중량')+tx('anchorId','앵커·클러치 규격','시스템명·등급')+tx('report','4점 인양 검토서','제작사 문서·도면 번호',2);
    else if(roll)object+=kg('unit','파형관 한 롤 중량')+kg('carrier','지지구 자중')+cap('carrierCap','지지구 적재 허용')+sel('carrierFit','전체 지지·끝단 구속',statusChoices)+
      sel('hitch','지지구 상부 걸이',{'':'구성 선택',straight:'지정 2점 · 대칭 직선 2줄',other:'다른 구성 · 별도 검토'},2)+tx('carrierRef','지지구 형식·승인 근거','제품 지침과 치구 도면·허용 방향',2);
    else object+=kg('unit','본당 중량')+f('qty','동시 인양 수량','본','n','정수')+sel('hitch','벨트 결속 방법',{'':'걸이법 선택',choke:'초크 2개',straight:'전용 지지구 직선 2줄',other:'그 외 · 별도 검토'},2);
    object+=kg('lower','하부 줄·연결구',true)+kg('upper','상부 줄·집합구',true)+kg('hook','훅블록 자중',true)+kg('extra','기타 장비 공제량',true);
    let crane=tx('machine','장비 종류','형식 선택 또는 직접 기재',2)+tx('crane','크레인·장비 번호','형식과 장비 번호',2)+f('boom','붐 길이','m')+tx('support','지지·인출 조건','전개량·방향',3)+
      f('radius','검토 작업반경 (최대)','m')+f('chartRadius','제원표 적용 반경','m')+kg('capacity','해당 정격총하중')+sel('chartOk','총하중 기준·경로',{'':'미확인',yes:'전 경로 대조',no:'다름·순하중표'})+
      tx('chart','해당 제원표 근거','쪽·행, 붐 각도, 카운터웨이트, 지지 조건',2)+tx('ground','지반·지지 검토','지내력·단부 이격·받침판',2);
    let geometry=sel('balance',mh?'검토서와 현물':'중앙·대칭·정적 조건',{'':'미확인',yes:mh?'지정 4점 일치':'대칭 조건 확인',no:'다름 · 별도 검토'},2);
    if(!dr||sp) {
      const unitChoices=mh?{'':'기준 선택',h:'수평각 θ',v:'수직 이탈각 β'}:{'':'기준 선택',h:'수평각 θ',a:'두 줄 벌림각 α',v:'수직 이탈각 β'};
      geometry+=sel('angleType',sp?'빔 위 각도 기준':'각도 기준',unitChoices)+f('angle',sp?'상부 2줄 각도':mh?'가장 기운 줄':'줄걸이 각도','°','z','기준 선택 후');
    }
    if(dr) geometry+=cap('shaftCap','축·지정 걸이 총 허용')+cap('beamCap','해당 스팬 빔 허용')+sel('fit','축·이탈방지·측판 간격',statusChoices,2);
    if(mh) geometry+=f('maxLeg','검토서 최대 줄 장력','kgf')+f('maxTop','검토서 상부 합력','kgf')+cap('anchorCap','방향별 앵커 허용')+cap('clutchCap','해당 클러치 허용');
    const side={'':'방향 선택',axial:'정렬·중앙하중',side:'제조사 허용 측하중',other:'미확인·금지 형식'};
    let gear=tx('slingId',dr?'하부 와이어로프 규격':mh?'인양 줄 종류·규격':'슬링벨트 규격·ID','종류·길이·규격·태그 번호',2)+cap('sling','줄 1개 직선 WLL')+cap('effective','걸이법 반영 1개 허용')+
       tx('shackleId','줄별 샤클 형식·규격','형식·핀·각인',2)+cap('shackle','줄별 샤클 WLL')+sel('direction','줄별 샤클 하중 방향',side);
    if(d.direction==='side')gear+=f('sideAngle','샤클 축 이탈각 δ','°')+f('remaining','제조사 잔존율','%')+tx('sideDoc','감하표·허용 근거','해당 모델·표·각도 범위',2);
    if(sp)gear+=cap('topWire','상부 줄당 유효 허용')+cap('topSide','상부 각 샤클 유효 허용')+tx('topId','상부 2줄·샤클 제원','규격·각도·감하표 번호',2);
    gear+=cap('master','집합구·상부 1점 허용')+cap('assembly','구성 전체 유효 허용')+tx('gearRef','용구·조립체 허용 근거','하중표·성적서·조립체 검토서',2)+
      sel('cert','걸이법·표시·핀·조건',statusChoices,2)+sel('dynamic','편심·동하중·현장 한계 검토',{'':'별도 검토 전',yes:'검토 근거 있음',no:'미충족'},2)+tx('conditions','추가 검토 근거와 제한','검토서·편심 및 충격 조건·제조사 제한',4);
    const path=tx('pick','A · 인양 위치','운반차 또는 적치 구역',2)+tx('land','B · 안착 위치','거치대 또는 설치 위치',2)+
      f('pickR','A 반경','m')+f('pickAz','A 방향','°','z','0~359.99')+f('landR','B 반경','m')+f('landAz','B 방향','°','z','0~359.99')+
      sel('turn','A → B 선회 방향',{'':'방향 선택',cw:'시계 방향',ccw:'반시계 방향',radial:'같은 방향 · 반경만 변경'},2)+
      tx('axis','도면 위쪽 기준','예) 도로 북측, 측점 0 방향',2)+
      tx('hazard','장애물·타 작업·이격','전선, 굴착단, 통행로 등',2)+tx('guard','통제선·신호수 위치','구획 범위와 신호수 대기 지점',2);
    const roles=tx('manager','작업지휘자')+tx('driver','운전원')+tx('signal','양중 신호수')+tx('guide','유도·통제 담당')+
      memo('route','인양 위치 → 안착 위치·반경 변화','계획도 번호, 전선·굴착부·선회 경로, 지반')+memo('order','작업 순서·신호 체계','체결, 시험 인양, 이동, 고정, 해체')+
      memo('protect','추락·낙하·전도·협착·붕괴 예방','방호, 하부 출입 금지, 지지 확인, 손 끼임 방지')+memo('stop','작업중지·비상조치·재개 조건','적용 풍속 근거와 한계, 이상 신호, 대피·연락, 재승인')+
      tx('attachments','첨부·현장 확인 기록','제원표·작업계획도·표시·체결 사진',2)+tx('writer','작성자')+tx('reviewer','검토자');
    form.innerHTML='<div class="desk-layout"><div class="desk-input">'+
      chunk('01','작업 정보 · '+jobs[current],object,methodText[current]+' 하부는 줄에 매달리는 쪽, 상부는 집합부입니다. 중복 합산하지 마세요.')+
      chunk('02','작업반경과 크레인 제원',crane,'제원표 적용 반경은 실제 반경 이상으로 잡고 해당 조건의 표에서 직접 읽으세요. 보간하지 않습니다. 정격총하중은 훅·달기구 포함 기준입니다.')+
      chunk('03',dr?'운반 치구와 하중 분담':'인양점과 줄걸이 각도',geometry,dr?'하부 두 줄은 수직인 경우만 계산합니다. 스프레더는 상부 두 줄의 각도를 별도로 입력합니다.':mh?'4줄을 균등 분담으로 보지 않습니다. 대각 2줄의 정적 비교값과 검토서 최대 장력 중 큰 값으로 비교합니다.':'대칭 두 줄의 수평각은 30° 이상 90° 미만입니다. 벌림각과 초크 조임각을 구분하세요.')+
      chunk('04','줄걸이·샤클 선정',gear,'WLL은 제품 표시 사용하중입니다. 1개 허용값은 실제 걸이·단말·접촉 조건을 반영하세요. 상부와 조립체에는 각도·측하중 등 모든 감하를 반영한 유효값을 씁니다. 각 줄의 용구가 다르면 가장 작은 허용값을 기입하세요.')+
      chunk('05','인양 동선 · A에서 B까지',path,'선회 중심에서 하중 중심까지의 반경입니다. 도면 위쪽을 0°로 두고 오른쪽 90°, 아래 180°, 왼쪽 270°로 입력합니다. 경유점과 최대 반경은 전 경로를 확인해 기록하세요.')+
      chunk('06','담당자와 작업 순서',roles)+
      chunk('07','작업 인원·장비 증빙과 안전점검',additionalFields())+
      chunk('08','위험별 예방대책',prevention(),'각 위험요인과 조치 방법을 현장에 맞게 수정하세요.')+'</div><aside id="lp-output"></aside></div>';
    for (const [i,head] of [...form.querySelectorAll('.df-sec h3')].entries()){
      const jump=document.createElement('button');
      jump.type='button';jump.className='button';jump.dataset.sheet=i===4?'route':'all';
      jump.textContent=i===4?'동선 보기 ↓':'현장 그림 ↓';
      const sec=head.closest('.df-sec');
      const group=({1:'crane',3:'pin',4:'path'})[i];
      if(group)head.insertAdjacentHTML('afterend',(group==='crane'?cranePicker():'')+library(group));
      if(i===2&&!mh&&(!dr||sp))sec.insertAdjacentHTML('beforeend',anglePanel());
      head.insertAdjacentHTML('beforeend','<button type="button" hidden data-confirm-set class="button"></button>');
      head.append(jump);
    }
    el('lp-real').value=matchedCrane()?.id||'';
    evaluate();setSheet(showing);
  }
  const positive=n=>Number.isFinite(n)&&n>0;
  const sum=(...args)=>args.every(Number.isFinite)?args.reduce((a,b)=>a+b,0):null;
  const scale=(v,factor)=>Number.isFinite(v)&&Number.isFinite(factor)?v*factor:null;
  function routeState(d){
    const ra=inputNum(d.pickR),rb=inputNum(d.landR),a=inputNum(d.pickAz,true),b=inputNum(d.landAz,true),op=inputNum(d.radius);
    const valid=a!==null&&b!==null&&a<360&&b<360;
    const conflict=!!(valid&&d.turn&&((a===b)!==(d.turn==='radial')||a===b&&ra&&ra===rb));
    const sweep=!valid||conflict||!d.turn?null:d.turn==='cw'?(b-a+360)%360:d.turn==='ccw'?-((a-b+360)%360):0;
    return {ra,rb,a,b,op,sweep,over:!!(op&&Math.max(ra,rb)>op),conflict,complete:!!(ra&&rb&&sweep!==null)};
  }
  function routePlan(d,t){
    const {ra,rb,a,b,op,complete,over,sweep}=t;
    const navy='#173656',blue='#155fae',orange='#ad4f12',danger='#ad2d23',teal='#096962';
    const txt=(x,y,s,tone=navy,size=14,align='start')=>'<text x="'+x+'" y="'+y+'" fill="'+tone+'" font-size="'+size+'" font-weight="700" text-anchor="'+align+'">'+safe(s)+'</text>';
    const path=(d,c,w,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+dash+'" fill="none"/>';
    const circle=(x,y,r,c,fill,dash='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+fill+'" stroke-width="1.7" stroke-dasharray="'+dash+'"/>';
    const at=(r,az)=>[133+r*Math.sin(az*Math.PI/180),126-r*Math.cos(az*Math.PI/180)];
    const extent=Math.max(ra,rb,op)||1;
    const scale=105/extent;
    const okA=ra&&a!==null&&a<360,okB=rb&&b!==null&&b<360;
    const A=okA?at(ra*scale,a):null,B=okB?at(rb*scale,b):null;
    const cap=op?op*scale:105;
    const hasDanger=over||t.conflict||a>=360||b>=360;
    const trim=(s,cap=16)=>s&&s.length>cap?s.slice(0,cap-1)+'…':s;
    let art='<rect x="1" y="1" width="262" height="250" fill="#f5f9fd" rx="8"/>'+
      (op?circle(133,126,cap,over?danger:'#6489ab',over?'#fff3ef':'#e8f3fc','5 4'):'')+
      path('M13 126H252M133 13V239','#acc3db',1,'3 5')+
      txt(13,22,'↑ 0°',navy,14)+txt(251,22,'90° →',navy,14,'end')+
      '<g transform="translate(133 126)"><rect x="-22" y="-10" width="44" height="20" rx="4" fill="#fcae38" stroke="#27415c"/>'+
      path('M-12 -16v32M12 -16v32',navy,3)+circle(0,0,6,navy,'#fff')+'</g>';
    if(A)art+=path('M133 126L'+A,blue,2,'4 3');
    if(B)art+=path('M133 126L'+B,orange,2,'4 3');
    if(complete){
      const points=Array.from({length:121},(_,j)=>at((ra+(rb-ra)*j/120)*scale,a+sweep*j/120));
      art+=path('M'+points.join('L'),over?danger:teal,3.8);
      const [x,y]=points[62],[u,v]=points[61];
      if(Math.hypot(x-u,y-v)>.04)art+='<path transform="translate('+x+' '+y+') rotate('+(Math.atan2(y-v,x-u)*180/Math.PI)+')" d="M8 0L-6 -7V7Z" fill="'+(over?danger:teal)+'"/>';
    }
    const close=A&&B&&Math.hypot(A[0]-B[0],A[1]-B[1])<27;
    const mark=(point,label,c,dx)=>{
      if(!point)return '';
      const [x,y]=point,nx=Math.max(14,Math.min(249,x+(close?dx:0)));
      return path('M'+x+' '+y+'H'+nx,c,1.8)+circle(x,y,2.4,c,c)+circle(nx,y,12,'#fff',c)+txt(nx,y+5,label,'white',15,'middle');
    };
    art+=mark(A,'A',blue,-21)+mark(B,'B',orange,21);
    const angleText=(v)=>v!==null&&v<360?fmt(v)+'°':'—';
    const head=hasDanger?'입력 조건 재검토':complete?'입력점 사이의 예상 경로':'A·B 반경과 방향 입력 전';
    art+=txt(280,22,head,hasDanger?danger:navy,16)+txt(280,45,'최대 검토 반경  '+fmt(op)+' m',over?danger:navy)+
      txt(280,72,'A   '+trim(d.pick||'인양 위치 미기재'),blue)+txt(303,92,fmt(ra)+' m   /   '+angleText(a))+
      txt(280,118,'B   '+trim(d.land||'안착 위치 미기재'),orange)+txt(303,138,fmt(rb)+' m   /   '+angleText(b))+
      path('M280 151H550','#ccdbe9',1)+txt(280,173,sweep===null?'선회 방향 미확인':sweep===0?'반경 방향 이동':(sweep>0?'시계 방향 ':'반시계 방향 ')+fmt(Math.abs(sweep))+'°',teal)+
      txt(280,196,'도면 위   '+trim(d.axis||'기준 미기재',13),navy,13)+txt(280,217,'신호수   '+trim(d.signal||'미지정',13),navy,13)+
      txt(280,239,'통제   '+trim(d.guard||'위치 미기재',15),navy,13);
    return '<figure class="lp-plate lp-route"><figcaption>인양 동선 배치도 <span>평면 · 선회 중심 기준</span></figcaption><svg role="img" aria-label="출발점 A와 안착점 B 및 검토 반경" viewBox="0 0 560 254">'+art+'</svg>'+
      '<p><b>장애물·간섭</b> '+safe(d.hazard||'현장 확인 필요')+'</p><p><b>운반 경로</b> '+safe(d.route||'경유 지점과 위험 구역을 입력하세요.')+'</p>'+
      '<small>점선 원은 검토 반경입니다. 중간 반경은 선형 보간한 예시입니다. 통제선·경유점·간섭과 장비 도달 여부는 현장도와 제원표로 검증하세요.</small></figure>';
  }
  function evaluate() {
    const d=state(),mh=current==='body',roll=current==='pipe',dr=current==='drum',sp=dr&&d.mode==='spread';
    syncMark();
    const n=k=>inputNum(d[k]),z=k=>inputNum(d[k],true);
    const tons=k=>scale(n(k),1000);
    const stops=[],pending=[],rows=[];
    const need=(yes,text)=>{if(!yes)pending.push(text);};
    const stop=(yes,text)=>{if(yes)stops.push(text);};
    const text=k=>!!d[k]?.trim();
    for (const field of fields) {
      if (!['n','z'].includes(field.type)) continue;
      const box=el('lp-'+field.key);
      const invalid=box.value!=='' && inputNum(box.value,field.type==='z')===null;
      box.setAttribute('aria-invalid',String(invalid));
      if(invalid)pending.push(field.label+'의 숫자·단위를 확인하세요.');
    }
    const borrowed=pendingFields();
    if(roll&&d.sku?.includes('실측 필요'))pending.push('파형관 롤 외경과 폭을 실측해 규격 칸에 기입하세요.');
    if(el('lp-angle-result')?.dataset.hold==='yes')stop(true,'좌우 줄 치수가 일치하지 않거나 각도 계산 범위를 벗어납니다. 대칭 계산을 적용하지 마세요.');
    if(borrowed.length)pending.push('예시 '+borrowed.length+'칸 포함 · 실측값·제원표와 현장 대책을 대조하세요.');
    if(borrowed.some(f=>f.key==='unit')&&roll&&templateList.pipe[Number(draft().id)]?.[1].calc)pending.push('파형관 참고 중량은 관만 계산했습니다. 부속·포장 등 인양되는 전체를 확인하세요.');
    if(dr&&d.sku?.includes('기입 필요'))pending.push('규격 칸에 드럼 번호를 적고 드럼 표지의 규격·길이와 맞는지 확인하세요.');
    if(dr&&borrowed.some(f=>['cable','tare','gross'].includes(f.key)))pending.push('케이블 무게는 제조사마다 다르고 빈 드럼 무게는 어림값입니다. 드럼 표지의 실중량·총중량으로 바꾸세요.');
    const qty=roll?1:n('qty'),validQty=Number.isInteger(qty)&&qty>0;
    const mass=dr?(d.weightMode==='gross'?n('gross'):d.weightMode==='sum'?sum(n('cable'),n('tare')):null):mh?n('part'):validQty?scale(n('unit'),qty):null;
    const lower=sum(mass,dr?z('axle'):roll?n('carrier'):0,z('lower'));
    const top=sum(lower,dr?n('beam'):0,z('upper'));
    const gross=sum(top,z('hook'),z('extra'));
    const angled=!dr||sp;
    const a=z('angle');
    const theta=!angled?90:a==null?null:d.angleType==='h'?a:d.angleType==='v'?90-a:d.angleType==='a'&&!mh?90-a/2:null;
    const validAngle=theta!==null && theta>=30 && (theta<90 || (mh&&theta===90));
    const supported=dr?(sp||d.mode==='beam')&&['shaft','lug'].includes(d.point):roll?d.hitch==='straight':mh||['choke','straight'].includes(d.hitch);
    const sin=validAngle?Math.sin(theta*Math.PI/180):null;
    const half=v=>scale(v,.5);
    const inclined=v=>validAngle?scale(v,1/(2*sin)):null;
    const staticT=dr?half(lower):inclined(lower);
    const leg=mh&&positive(staticT)&&n('maxLeg')?Math.max(staticT,n('maxLeg')):staticT;
    const combined=mh&&positive(top)&&n('maxTop')?Math.max(top,n('maxTop')):top;
    const topLeg=sp?inclined(top):null;
    const designGross=mh?sum(combined,z('hook'),z('extra')):gross;
    const op=n('radius'),ref=n('chartRadius');
    const pathFacts=routeState(d);
    for(const key of ['pickAz','landAz']){
      const v=z(key);
      if(v!==null&&v>=360){
        el('lp-'+key).setAttribute('aria-invalid','true');
        stop(true,'A·B 방향은 도면 위쪽을 0°로 두고 시계 방향 360° 미만으로 입력하세요.');
      }
    }
    need(pathFacts.complete,'출발·안착 반경과 방향, 선회 방식을 확인하세요. 미입력 경로는 표시하지 않습니다.');
    stop(pathFacts.over,'출발 또는 안착 반경이 검토 작업반경을 초과합니다. 전 경로 최대 반경과 제원표를 다시 확인하세요.');
    stop(pathFacts.conflict,'출발·안착이 같거나 선회 방식과 방향이 맞지 않습니다. 두 지점을 다시 확인하세요.');
    if(roll){
      need(d.carrierFit==='yes'&&text('carrierRef')&&n('carrier')&&n('carrierCap'),'파형관의 승인된 지지구·적재 허용값·실중량과 끝단 구속을 대조하세요.');
      stop(d.carrierFit==='no','코일 지지·구속 조건이 일치하지 않습니다.');
    }
    const selectedCrane=matchedCrane();
    const outside=!!selectedCrane&&Math.max(op,ref,pathFacts.ra,pathFacts.rb)>selectedCrane.radius;
    stop(outside,'선택 형식의 공개 주붐 최대반경을 벗어납니다. 장비 형식과 작업범위도를 재검토하세요.');
    const validChart=!outside&&!borrowed.length&&!pathFacts.over&&pathFacts.complete&&!!op&&!!ref&&op<=ref&&d.chartOk==='yes'&&!!n('boom')&&text('chart')&&text('crane')&&text('support');
    const rate=n('remaining'),delta=n('sideAngle');
    const sideValid=d.direction==='side'&&delta&&delta<=90&&rate&&rate<=100&&text('sideDoc');
    const adjusted=d.direction==='axial'?tons('shackle'):sideValid?scale(tons('shackle'),rate/100):null;
    const sling=n('effective')&&n('sling')?Math.min(tons('effective'),tons('sling')):null;
    const cut=dr&&(!n('width')||!n('span')||n('span')<=n('width'));
    const validForce=(!roll||(d.carrierFit==='yes'&&text('carrierRef')&&n('carrierCap')))&&supported&&(!angled||validAngle)&&d.balance==='yes'&&!cut&&(!dr||d.fit==='yes')&&(!mh||(text('report')&&n('maxLeg')&&n('maxTop')))&&(dr||mh||qty===1);
    const validGear=!borrowed.length&&!!validForce&&d.cert==='yes'&&text('gearRef');
    need(positive(gross),'인양물과 용구·훅·공제량을 모두 입력하세요. 없는 자중은 0을 입력합니다.');
    need(text('proof')&&text('sku'),'인양물 식별 정보와 중량 근거가 필요합니다.');
    if(!mh&&!dr&&!roll) {
      need(validQty,'동시 인양 수량은 양의 정수로 적으세요.');
      need(qty===1,'여러 본을 함께 들 때는 결속·하중 분담을 별도 검토하세요.');
    }
    need(supported,'현장 체결 방식과 지정 인양점을 확인하세요. 지원하지 않는 방식은 별도 검토하세요.');
    const flat=angled&&theta!==null&&theta<30;
    stop(flat,'수평각이 30° 미만이라 줄 장력이 크게 늘어납니다. 줄을 길게 하거나 인양 방법을 바꿔 다시 검토하세요.');
    if(angled)need(validAngle||flat,mh?'검토서상 수평각 30~90° 범위인지 확인하세요.':'수평각 30° 이상 90° 미만의 범위에서 각도 기준을 확인하세요.');
    if(dr) {
      need(!cut,'드럼 외폭과 양측 수직 줄 간격을 확인하세요.');
      stop(n('width')&&n('span')&&n('span')<=n('width'),'줄 간격이 외폭 이하입니다. 측판 간섭과 치구 도면을 재검토하세요.');
      need(d.fit==='yes','정격 치구·지정점·측판 여유와 이탈 방지 확인이 필요합니다.');
    }
    if(mh){
      need(text('report')&&text('anchorId')&&n('maxLeg')&&n('maxTop'),'맨홀 제작도·4점 검토서의 최대 줄 장력과 상부 합력이 필요합니다.');
      stop(n('maxTop')&&positive(top)&&n('maxTop')<top,'상부 검토하중이 정적 합계보다 작습니다. 자중 포함 기준을 재확인하세요.');
    }
    need(validChart,'장비 번호·붐·지지 조건과 실제 반경에 맞는 정격총하중표를 대조하세요.');
    stop(op&&ref&&op>ref,'제원표 반경이 실제 작업반경보다 작습니다. 해당 허용값을 적용할 수 없습니다.');
    stop(positive(sling)&&n('effective')>n('sling'),'한 줄 유효 허용이 직선 정격보다 큽니다. 조립체 또는 바구니 정격 혼입을 확인하세요.');
    need(d.balance==='yes'&&d.cert==='yes','하중 분담과 실제 결속·장구 조건을 확인하세요.');
    need(d.dynamic==='yes'&&text('conditions')&&text('ground'),'편심·충격·현장 한계와 지반 검토 근거를 기록하세요.');
    stop([d.balance,d.cert,d.chartOk,d.dynamic,dr?d.fit:''].includes('no'),'현물·제원 또는 적용 조건이 불일치합니다.');
    need(text('gearRef')&&text('slingId')&&text('shackleId')&&(!sp||text('topId')),'슬링·샤클 규격 및 하중표 근거를 입력하세요.');
    need(d.direction==='axial'||sideValid,'샤클 정렬을 확인하세요. 측하중은 해당 제품 허용각과 감하표의 잔존율이 필요합니다.');
    stop(d.direction==='side'&&(delta>90||rate>100),'측하중 입력 범위나 제품 허용 조건을 재검토하세요.');
    const match=(name,required,allowed,verified=true,unit='kgf')=>{
      const filled=positive(required)&&positive(allowed);
      const pct=filled?required/allowed*100:null;
      const over=filled&&required>allowed*(1+1e-12);
      const limit=filled&&!over&&required>=allowed*(1-1e-12);
      const kind=over?'bad':limit||!filled||!verified?'wait':'ok';
      const label=over?'용량 부족':limit?'정격 경계':!filled?'입력 필요':!verified?'근거 확인':'수치 충족';
      if(over)stops.push(name+'의 허용값을 초과합니다. 규격 또는 인양 방법을 재검토하세요.');
      if(limit)pending.push(name+'에 여유가 없습니다. 적용 기준과 실제 조건을 재검토하세요.');
      if(!filled)pending.push(name+'의 하중·유효 허용값을 확인하세요.');
      rows.push({name,required,allowed,unit,kind,label,pct});
    };
    match('크레인 총하중',designGross,n('capacity'),validChart&&(!mh||(!!n('maxTop')&&text('report'))),'kg');
    if(roll)match('지지구 적재',mass,tons('carrierCap'),validGear);
    if(dr) {
      match('축·걸이 전체',mass,tons('shaftCap'),validGear);
      match('빔 하부 하중',lower,tons('beamCap'),validGear);
    }
    match(dr?'하부 와이어 1줄':mh?'인양 줄 1개':'벨트 1개',leg,sling,validGear&&text('slingId'));
    match('줄별 샤클 1개',leg,adjusted,validGear&&text('shackleId'));
    if(sp){
      match('상부 줄 1개',topLeg,tons('topWire'),validGear&&text('topId'));
      match('상부 줄별 샤클',topLeg,tons('topSide'),validGear&&text('topId'));
    }
    if(mh) {
      match('앵커 1개',leg,tons('anchorCap'),validGear&&text('anchorId'));
      match('클러치 1개',leg,tons('clutchCap'),validGear&&text('anchorId'));
    }
    match('상부 집합부',combined,tons('master'),validGear);
    match('전체 조립체',combined,tons('assembly'),validGear);
    const missing=fields.filter(x=>!text(x.key)).map(x=>x.label);
    if(d.balance==='no'&&!mh)pending.push('비대칭 하중입니다. 대칭식은 예시이며 각 줄 하중 분담을 별도 검토하세요.');
    if(missing.length)pending.push('미작성　'+missing.join(' · '));
    const kind=stops.length?'bad':pending.length?'wait':'ok';
    const status=kind==='bad'?'인양 보류 · 재검토':borrowed.length?'예시 포함 · 현장 사용 금지':kind==='wait'?'확인 필요 · 검토 중':'입력 정격 범위 내 · 현장 승인 별도';
    const opText='작업반경 '+fmt(op)+' m / 적용표 '+fmt(ref)+' m';
    const forceLabel=dr?'하부 한 줄':mh?'한 줄 비교값':'한 줄 장력';
    const output='<div class="dv-status '+kind+'" role="status"><b>'+status+'</b><span>'+opText+'</span></div>'+
      '<div class="dv-stats"><span>인양물<b>'+fmt(mass)+' kg</b></span><span>장비 정적 총량<b>'+fmt(gross)+' kg</b></span><span>'+forceLabel+'<b>'+fmt(leg)+' kgf</b></span></div>';
    const lowerFormula=dr?'하부 수직 2줄　'+fmt(lower)+' ÷ 2 = '+fmt(staticT)+' kgf':(mh?'대각 2줄 비교　':'대칭 2줄　')+fmt(lower)+' ÷ (2 × sin '+fmt(theta)+'°) = '+fmt(staticT)+' kgf';
    const parts=[lowerFormula];
    if(!supported||d.balance!=='yes'||(roll&&d.carrierFit!=='yes')||(dr&&(cut||d.fit!=='yes'))||(!dr&&!mh&&qty!==1))parts.unshift('가정에 따른 참고값 · 현장 조건 확인 전 적용 금지');
    if(dr&&sp)parts.push('빔 상부 합계　'+fmt(lower)+' + '+fmt(n('beam'))+' + '+fmt(z('upper'))+' = '+fmt(top)+' kgf');
    if(sp)parts.push('상부 한 줄　'+fmt(top)+' ÷ (2 × sin '+fmt(theta)+'°) = '+fmt(topLeg)+' kgf');
    if(mh)parts.push('4점 균등분담 금지 · 검토서와 정적 비교 중 큰 값 사용. 검토서 미입력 시 정적 참고값만 표시합니다.');
    if(dr&&!sp)parts.push(d.mode==='beam'?'중앙 상부 1점　'+fmt(top)+' kgf':'상부 구성 미확인 · 하부 수직 가정만 표시');
    if(d.direction==='side')parts.push('샤클 허용　'+fmt(tons('shackle'))+' × '+fmt(rate)+'% = '+fmt(adjusted)+' kgf');
    const result='<div class="dv-table"><div class="dv-row dv-head"><span>검토 위치</span><span>요구 하중</span><span>유효 허용</span><span>사용률</span><span>비교</span></div>'+
      rows.map(r=>'<div class="dv-row '+r.kind+'"><b>'+r.name+'</b><span>'+fmt(r.required)+'</span><span>'+fmt(r.allowed)+'</span><span>'+(r.pct===null?'—':fmt(r.pct)+'%')+'</span><strong>'+r.label+'</strong></div>').join('')+'</div>';
    const figure=diagram(current,d,theta,sp,leg,topLeg);
    const math='<div class="dv-math">'+parts.map(t=>'<div>'+t+'</div>').join('')+'</div>';
    const alerts=[...stops,...pending];
    const note='<p class="dv-note">장비는 kg, 나머지는 kgf 기준입니다. 1 t 정격을 1,000 kgf로 비교합니다. 표시값은 소수 셋째 자리까지 반올림하며 계산은 원값을 사용합니다. 입력 정격 비교만으로 인양을 승인하지 않습니다.</p>';
    const live={d,mass,op,ref,designGross,kind,theta,validAngle,sp,leg,topLeg,pathFacts};
    const side='<figure class="lp-plate lp-side"><figcaption>인양 현장 · '+jobs[current]+' <span>측면 개념도 · 축척 없음</span></figcaption>'+twin(current,true,false,live)+
      '<small>점선은 미확정 줄걸이입니다. 형상·지지점·높이와 신호수 위치는 개념 표시입니다. 실제 이격과 지지 조건은 별도로 확인하세요.</small></figure>';
    const map=routePlan(d,pathFacts);
    const plates='<div class="lp-plots">'+side+map+'</div>';
    const drawingsPrint=plates.replaceAll('id="planSite','id="paperSite').replaceAll('url(#planSite','url(#paperSite');
    const toolbar='<div class="lp-guide"><button type="button" data-sheet="all">현장·동선</button><button type="button" data-sheet="route">동선 보기</button><button type="button" data-sheet="loads">장력·용량 검토</button></div>';
    const preview=el('lp-output');
    const sheet=preview.dataset.sheet||'all';
    preview.innerHTML=output+toolbar+(stops.length?'<p class="lp-urgent">'+safe(stops[0])+'</p>':'')+plates+'<div class="lp-eval">'+figure+math+result+note+'</div>'+
      '<div class="dv-alerts">'+alerts.map((x,i)=>'<p class="'+(i<stops.length?'bad':'wait')+'">'+safe(x)+'</p>').join('')+'</div>';
    preview.querySelector('[data-sheet="'+sheet+'"]').setAttribute('aria-pressed','true');
    return {output,figure,math,result,note,alerts,kind,status,rows,drawingsPrint};
  }
  form.addEventListener('click',e=>{
    const button=e.target.closest('button[data-sheet]');
    if(!button)return;
    const out=el('lp-output');
    out.dataset.sheet=button.dataset.sheet;
    for(const b of out.querySelectorAll('button[data-sheet]'))b.setAttribute('aria-pressed',String(b.dataset.sheet===out.dataset.sheet));
    out.scrollTop=0;
    if(matchMedia('(max-width:940px)').matches)out.scrollIntoView({behavior:'instant'});
  });
  function diagram(job,d,theta,sp,leg,topLeg) {
    const dr=job==='drum',mh=job==='body';
    const p=(path,color='#225987',w=3)=>'<path d="'+path+'" stroke="'+color+'" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="'+w+'"/>';
    const label=(x,y,s,c='#214368',align='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+align+'">'+safe(s)+'</text>';
    const circle=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4" stroke="#714815" stroke-width="2" fill="#ffc150"/>';
    const rect=(x,y,w,h,c='#fac161')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" stroke="#284969" stroke-width="1.6" fill="'+c+'"/>';
    const valid=theta!=null&&theta>=30&&(theta<90||mh&&theta===90);
    let drawing='',title='',sub='';
    if(dr) {
      const shaft=d.point==='shaft';
      const noMethod=!['beam','spread'].includes(d.mode);
      title=noMethod?'드럼 운반 치구 선택':sp?'스프레더 · 상부 두 줄':'인양빔 · 중앙 한 점';
      sub=noMethod?'치구 형식과 제조사 지정 인양점을 확인하세요.':'하부는 수직 2줄 · 축 이탈과 측판 간섭을 확인하세요.';
      drawing=rect(156,116,116,45,'#385978');
      for(let x=162;x<272;x+=6)drawing+=p('M'+x+' 119v39','#86afd0',2);
      drawing+=rect(143,102,13,73,'#d39b62')+rect(272,102,13,73,'#d39b62');
      if(!noMethod) {
        const spreadRun=valid?Math.min(98,62/Math.tan(theta*Math.PI/180)):84;
        const apex=valid?76-spreadRun*Math.tan(theta*Math.PI/180):14;
        if(sp) drawing+=p('M'+(214-spreadRun)+' 76L214 '+apex+'L'+(214+spreadRun)+' 76','#1763ab',4)+circle(214,apex)+label(12,30,'상부 θ '+(valid?fmt(theta)+'°':'—'))+label(417,29,'상부 한 줄','#225987','end')+label(417,47,fmt(topLeg)+' kgf','#225987','end');
        else drawing+=p('M214 13V76','#225987',5)+circle(214,13)+label(230,37,'상부 1점');
        drawing+=rect(106,73,216,12)+p('M116 85v53M312 85v53','#146e77',4)+circle(116,85)+circle(312,85);
      }
      if(shaft)drawing+=rect(95,135,238,7,'#efaf50')+rect(99,129,7,19)+rect(322,129,7,19);
      if(d.point==='lug')drawing+=p('M117 138H142 M285 138H311','#d38d2b',6);
      if(!noMethod&&(shaft||d.point==='lug'))drawing+=circle(116,138)+circle(312,138);
      drawing+=label(6,109,'하부 수직','#05675b')+label(6,126,fmt(leg)+' kgf','#05675b')+label(418,160,shaft?'관통축':d.point==='lug'?'지정 걸이':'체결부 확인','#8d4213','end');
    } else {
      title=mh?'맨홀 · 지정 4점':job==='pipe'?'파형관 · 지지구 상부 두 줄':'직관 · 양쪽 지지';
      sub=mh?'4점의 배치 그림입니다. 검토서의 최대 줄 장력과 대조하세요.':'좌우 대칭인 두 줄의 수평각 θ를 사용합니다.';
      const run=mh?94:valid?Math.min(job==='pipe'?48:127,100/Math.tan(theta*Math.PI/180)):job==='pipe'?41:90;
      const tip=mh?(valid?Math.max(12,93-98*Math.tan(theta*Math.PI/180)):17):valid?116-run*Math.tan(theta*Math.PI/180):16;
      if(mh) {
        drawing+=rect(104,122,191,45,'#c7d9e9')+p('M104 122l32 -29H327L295 122H104M327 93v44l-32 30','#2c506e',2);
        drawing+='<polygon points="156,114 173,100 282,100 265,114" fill="#73879c"/>';
        const anchorY=valid?Math.max(12,93-98*Math.tan(theta*Math.PI/180)):17;
        for(const [x,y] of [[120,122],[280,122],[148,93],[312,93]])drawing+=p('M214 '+anchorY+'L'+x+' '+y)+circle(x,y);
      } else {
        if(job==='pipe'){
          drawing+='<g transform="translate(214 141) scale(.72)">'+spiralPipe()+'</g>'+rect(214-Math.max(46,run+4),114,Math.max(46,run+4)*2,5,'#2870a4')+p('M'+(214-run)+' 116L214 '+tip+'L'+(214+run)+' 116','#1763ab',4)+circle(214-run,116)+circle(214+run,116);
        }else{
        drawing+=rect(59,116,310,36,'#a7c8e4')+p('M'+(214-run)+' 116L214 '+tip+'L'+(214+run)+' 116','#1763ab',4);
        for(const x of [214-run,214+run])drawing+=p('M'+x+' 117v34','#d88014',6)+circle(x,116);
        }
        drawing+=p('M214 '+tip+'V116','#7797af',1);
      }
      drawing+=circle(214,tip)+label(9,26,'수평 θ '+(valid?fmt(theta)+'°':'—'))+label(418,26,mh?'수직 이탈 β '+(valid?fmt(90-theta)+'°':'—'):'벌림 α '+(valid?fmt(180-2*theta)+'°':'—'),'#753e9c','end');
    }
    return '<figure class="dv-figure"><figcaption>'+title+'　<span>검토용 개념도 · 축척 없음</span></figcaption><svg viewBox="0 0 428 181" role="img" aria-label="'+title+'">'+drawing+'</svg><small>'+sub+'</small></figure>';
  }
  const readPlan=()=>{ for(const box of form.querySelectorAll('[data-lp]'))state()[box.dataset.lp]=box.value.trim(); };
  const selectJob=job=>{
    current=job;
    shareField.hidden=true;shareFeedback.textContent='';
    el('lp-message').textContent='';
    if(!meta.has(state())&&!Object.keys(state()).length){
      const id=params.get('preset');
      const allowed=['manual','text',...openTemplates(job)];
      plans[current]=fromTemplate(params.get('job')===job&&allowed.includes(id)?id:firstTemplate(job));
    }
    if(state().date===undefined)state().date=workDate.value;
    if(!el('lp-types').children.length&&params.get('sheet')==='standard')showing=true;
    renderPlan();
  };
  form.addEventListener('input',e=>{
    if(!e.target.dataset.lp)return;
    const previousMachine=matchedCrane();
    readPlan();
    el('lp-message').textContent='';
    const k=e.target.dataset.lp;
    if(k==='machine'&&previousMachine!==matchedCrane()){
      const match=matchedCrane();
      form.querySelector('.lp-real').outerHTML=cranePicker();
      if(previousMachine||match){
        for(const key of ['boom','chartRadius','capacity','chart','hook','extra','support','crane','ground']){
          el('lp-'+key).value='';state()[key]='';draft().pending.delete(key);
        }
      }
    }
    draft().touched=true;
    draft().pending.delete(k);
    const reset=key=>{if(el('lp-'+key)){el('lp-'+key).value='';state()[key]='';}};
    if(['pickR','pickAz','landR','landAz','turn','axis','radius','chartRadius','capacity','boom','crane','support'].includes(k))reset('chartOk');
    if(['angle','sling','effective','shackle','sideAngle','remaining','slingId','shackleId','span','width','topWire','topSide','mode'].includes(k))reset('cert');
    if(['width','span'].includes(k))reset('fit');
    if(['chart','ground','machine'].includes(k))reset('chartOk');
    if(['rigEnd','gearRef','shackle','topId','slingCheck','master','assembly','remaining','sideDoc'].includes(k))reset('cert');
    if(k==='shackle'&&state().shackleId?.startsWith('GPGHMB'))reset('shackleId');
    if(k==='shackleId'&&draft().pending.has('shackle'))reset('shackle');
    if(['ground','machine','support','boom','hook','extra','chart','chartRadius','capacity','conditions'].includes(k))reset('dynamic');
    if(k==='sideAngle'){reset('remaining');reset('sideDoc');}
    if(['unit','carrier','carrierCap','carrierRef','hitch'].includes(k))reset('carrierFit');
    if(['unit','carrier','carrierCap','angleType','hitch','point','mode','weightMode','radius','pickR','pickAz','landR','landAz','turn','part','cable','gross','tare','qty','angle','upper','lower','axle','beam'].includes(k))reset('dynamic');
    if(e.target.tagName!=='SELECT')evaluate();
  });
  form.addEventListener('change',e=>{
    if(renderingPlan)return;
    const key=e.target.dataset.lp;
    if(!key)return;
    readPlan();
    if(e.target.tagName==='SELECT'){draft().touched=true;draft().pending.delete(key);}
    if(['weightMode','mode','point','direction','angleType','hitch'].includes(key)){
      const d=state();
      if(key==='weightMode')for(const k of ['gross','cable','tare'])delete d[k];
      if(key==='angleType')delete d.angle;
      if(key==='direction')for(const k of ['sideAngle','remaining','sideDoc'])delete d[k];
      if(key==='mode')for(const k of ['angle','angleType','topWire','topSide','topId','beamCap','beam','fit'])delete d[k];
      if(key==='point')for(const k of ['shaftCap','axle','fit'])delete d[k];
      if(key==='hitch')delete d.effective;
      if(key!=='weightMode')delete d.cert;
      renderPlan();
      el('lp-'+key).focus({preventScroll:true});
    }else evaluate();
  });
  el('lp-types').addEventListener('click',e=>{if(e.target.dataset.job){selectJob(e.target.dataset.job);if(realDrawing(current)&&current!==activeDrawing)showDrawing(current);}});
  el('lp-clear').onclick=()=>{
    if(!window.confirm(jobs[current]+' 작성 내용을 초기화할까요? 다른 품목은 유지됩니다.'))return;
    plans[current]=fromTemplate('manual'); selectJob(current);setSheet(false);
  };
  el('lp-store').onclick=()=>{
    readPlan();
    const payload={format:'lift-plan-v3',job:current,template:draft().id,pending:pendingFields().map(x=>x.key),values:Object.fromEntries(fields.map(x=>[x.key,state()[x.key]||'']))};
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
    link.download='중량물_작업계획서_'+jobs[current].replaceAll(' ','_')+'_'+(state().date||'작업일미정')+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    el('lp-message').textContent='작성본 저장 요청 · 이 파일로 다시 편집할 수 있습니다.';
  };
  el('lp-restore').onclick=()=>el('lp-file').click();
  el('lp-file').onchange=async e=>{
    const file=e.target.files[0];
    if(!file)return;
    e.target.value='';
    const msg=el('lp-message');
    try{
      if(file.size>150000)throw Error();
      const obj=JSON.parse(await file.text());
      if(!['lift-plan-v1','lift-plan-v2','lift-plan-v3'].includes(obj?.format)||!Object.hasOwn(jobs,obj.job)||typeof obj.job!=='string'||!obj.values||Array.isArray(obj.values)||typeof obj.values!=='object')throw Error();
      const legacy=obj.format==='lift-plan-v1';
      const job=legacy&&obj.job==='pipe'?'straight':obj.job,previous=plans[job],before=current;
      if(legacy&&obj.job==='straight')throw Error();
      const imported=Object.create(null);
      for(const [key,val] of Object.entries(obj.values)){
        if(!/^[a-zA-Z][a-zA-Z0-9]{0,31}$/.test(key)||typeof val!=='string'||val.length>800)throw Error();
        imported[key]=val;
      }
      if(legacy){
        for(const key of ['pick','land','pickR','pickAz','landR','landAz','turn','axis','hazard','guard'])imported[key]='';
        if(Object.hasOwn(imported,'chartOk'))imported.chartOk='';
      }
      const v3=obj.format==='lift-plan-v3';
      if(!v3)for(const k of extras)imported[k]='';
      if(v3&&(!Array.isArray(obj.pending)||obj.pending.some(k=>typeof k!=='string'||!Object.hasOwn(imported,k)||!imported[k])||typeof obj.template!=='string'||!['text','manual',...templateList[job].map((_,i)=>String(i))].includes(obj.template)))throw Error();
      meta.set(imported,{id:v3?obj.template:'manual',pending:new Set(v3?obj.pending:[]),touched:true});
      if(meta.get(previous)?.touched&&Object.entries(previous).some(([k,v])=>v&&k!=='date')&&!window.confirm(jobs[job]+'의 현재 입력을 저장본으로 바꿀까요?'))return;
      try{
        plans[job]=imported;
        current=job;
        renderPlan();
        if(Object.keys(imported).length!==fields.length||fields.some(f=>!Object.hasOwn(imported,f.key)||el('lp-'+f.key).value!==imported[f.key]))throw Error();
      }catch{
        current=before;
        plans[job]=previous; renderPlan(); throw Error();
      }
      if(realDrawing(job)&&job!==activeDrawing)showDrawing(job);
      msg.textContent=jobs[job]+' 작성본을 불러왔습니다. '+(!v3?'이전 서식입니다. 추가 항목과 제원표를 다시 확인하세요.':'현장 조건을 다시 대조하세요.');
      el('planner').scrollIntoView();
    }catch{msg.textContent='저장본의 형식이나 값이 맞지 않습니다. 이 화면에서 저장한 JSON 파일을 선택하세요.';}
  };
  function printOnly(markup,docTitle) {
    const sheet=el('desk-print');
    sheet.innerHTML=markup;
    printing=true;
    const priorTitle=document.title;
    document.title=docTitle;
    document.body.classList.add('desk-printing');
    function finish(){
      window.removeEventListener('afterprint',finish);
      document.body.classList.remove('desk-printing');
      printing=false;
      document.title=priorTitle;
      sheet.replaceChildren();
    }
    window.addEventListener('afterprint',finish);
    try {if(!nativePrint)window.print();} catch(err) {finish();throw err;}
  }
  function standard(report,mode='print'){
    const preview=mode==='preview',blank=mode==='blank',d=state(),fMap=new Map(fields.map(f=>[f.key,f]));
    const waiting=pendingFields().length;
    const label=blank?'빈 서식 · 현장 기입용':waiting?'예시 '+waiting+'칸 포함 · 현장 사용 금지':'현장 검토용 · 승인 별도';
    function entry(key){
      const f=fMap.get(key);
      if(!f)return '';
      const v=d[key],example=v&&draft().pending.has(key);
      const display=v?(typeof f.type==='object'?f.type[v]:v)+(f.unit?' '+f.unit:''):'';
      if(blank)return '<span class="std-fill">'+(f.unit?safe(f.unit):'　')+'</span>';
      const text=display?(example?'<i>예시</i> ':'')+safe(display):'<span class="std-empty">미기재</span>';
      return preview?'<button type="button" class="std-item" data-edit="'+key+'" aria-label="'+safe(f.label+' 수정')+'">'+text+'</button>':text;
    }
    function table(rows){
      return '<table class="std-table"><colgroup><col style="width:19%"><col style="width:31%"><col style="width:19%"><col style="width:31%"></colgroup><tbody>'+
        rows.map(keys=>{
          const active=keys.filter(k=>fMap.has(k));
          if(!active.length)return '';
          return '<tr>'+active.map(key=>'<th scope="row">'+fMap.get(key).label+'</th><td'+(active.length===1?' colspan="3"':'')+'>'+entry(key)+'</td>').join('')+'</tr>';
        }).join('')+'</tbody></table>';
    }
    const section=(num,title)=>'<h3><b>'+num+'</b>'+title+'</h3>';
    const dr=current==='drum',mh=current==='body',roll=current==='pipe';
    const cargo=dr?[['weightMode','gross'],['cable','tare'],['mode','point'],['axle','beam'],['width','span'],['shaftCap','beamCap'],['fit']]:
      mh?[['part','anchorId'],['report'],['maxLeg','maxTop'],['anchorCap','clutchCap']]:
      roll?[['unit','carrier'],['carrierCap','carrierFit'],['hitch','carrierRef']]:[['unit','qty'],['hitch']];
    const banner=(n,title)=>'<header class="std-head"><div><small>중량물 취급 작업계획서　/　'+jobs[current]+'</small><h2>'+title+'</h2></div><div><b>'+label+'</b><br>'+(!blank&&d.date?safe(d.date):'작업일　　　　　')+'　·　'+n+'</div></header>';
    const slab=blank?'<p>장비의 실제 조건별 제원표와 인양물 및 줄걸이 용구의 증빙을 첨부하세요.</p>':report.output;
    const first=banner('01','표준 중량물 취급 작업계획서')+slab+
      section('1','작업개요 및 배치 인원')+
      table([['name','firm'],['date','place'],['manager','driver'],['signal','guide'],['team','license'],['comms','speed'],['order']])+
      section('2','중량물 제원 및 고정 방법')+
      table([['sku','proof'],['shape'],...cargo,['lower','upper'],['hook','extra']])+
      '<p class="std-hint">'+(roll&&!blank&&draft().pending.has('unit')&&templateList.pipe[Number(draft().id)]?.[1].calc?'파형관 규격표 참고 · '+templateList.pipe[Number(draft().id)][1].calc+' · 실중량 재확인. ':'')+(dr&&!blank&&['cable','gross'].some(k=>draft().pending.has(k))&&templateList.drum[Number(draft().id)]?.[1].calc?'제조사 공개 제원 참고 · '+templateList.drum[Number(draft().id)][1].calc+' · 드럼 표지로 재확인. ':'')+methodText[current]+'</p>'+
      section('3','장비 제원 및 현장 조건')+
      table([['machine','crane'],['inspection','insurance'],['boom','support'],['radius','chartRadius'],['capacity','chartOk'],['chart'],['ground'],['safety'],['wind','distance']])+
      '<p class="std-foot">안전보건공단 2021-교육혁신실-840 작성 예시를 바탕으로 구성한 현장용 표준안입니다. 발주처 지정 양식과 현장 조건을 확인하세요.</p>';
    const second=banner('02','줄걸이와 인양하중 검토')+
      section('3-1','체결 및 용구 명세')+
      table([['angleType','angle'],['balance','direction'],['slingId','rigEnd'],['sling','effective'],['shackleId','shackle'],['sideAngle','remaining'],['sideDoc'],['topWire','topSide'],['topId'],['master','assembly'],['gearRef','slingCheck'],['cert','dynamic'],['conditions']])+
      section('3-2','1회 인양하중과 허용하중 비교')+
      (blank?'<div class="std-space">장력 산식 · 장비 · 지지구 · 슬링 · 샤클 · 집합부의 허용하중 및 사용률</div>':
        '<div class="std-analysis">'+report.figure+'<div>'+report.result+'</div></div>'+report.math+report.note)+
      section('4','위험요인별 재해예방대책')+
      table([...Object.keys(hazards).map(k=>[k]),['protect'],['stop']])+
      '<p class="std-foot">작업 전 지형·지반과 가공선, 지하 매설물, 타 작업 간섭을 확인합니다. 장비·하중·작업 조건이 바뀌면 작업을 멈추고 계획을 다시 검토합니다.</p>';
    const third=banner('03','작업계획도와 현장 확인')+
      section('5','인양 현장 및 운반 경로')+
      (blank?'<div class="std-space tall">인양 현장 측면도　/　동선 배치도 · 장비 및 인력, 위험구역, 장애물, A → B 위치와 경로</div>':
        (preview?report.drawingsPrint.replaceAll('id="paperSite','id="previewSite').replaceAll('url(#paperSite','url(#previewSite'):report.drawingsPrint))+
      table([['pick','land'],['pickR','pickAz'],['landR','landAz'],['turn','axis'],['hazard','guard'],['route']])+
      section('6','붙임자료 및 작업 전 확인')+
      table([['attachments'],['writer','reviewer']])+
      '<p>첨부 대조　□ 중량 증빙　□ 장비 제원표·검사 기록　□ 줄걸이·치구 허용표　□ 현장 실측도　□ 위험성평가·교육 기록</p>'+
      (blank?'':report.alerts.length?'<div class="std-hold"><b>검토할 사항</b>　'+report.alerts.map(safe).join(' / ')+'</div>':'<p>입력한 수치 간 비교 결과입니다. 작업지휘자와 관계자가 실제 작업 조건을 대조하고 승인 절차를 거치세요.</p>')+
      '<div class="std-sign"><b>작업계획 전달 및 서명</b><div>작업지휘자　　　　(인)　　 양중 신호수　　　　(인)　　 유도자　　　　(인)　　 운전원　　　　(인)</div>'+
      '<div>근로자 교육 확인　　　　(인)　　　　　　　(인)　　　　　　　(인)　　　　　　　(인)　　 □ 명단 별첨</div>'+
      '<div>작성　　　　　　　 (인)　　　　 검토　　　　　　　 (인)　　　　 승인　　　　　　　 (인)</div></div>';
    return '<article class="std-doc">'+[first,second,third].map(body=>'<section class="std-page">'+body+'</section>').join('')+'</article>';
  }
  function printPlan(){
    readPlan();
    printOnly(standard(evaluate()),'표준 중량물 취급 작업계획서 · '+jobs[current]);
  }
  el('lp-blank-print').onclick=()=>{
    readPlan();
    printOnly(standard(evaluate(),'blank'),'중량물 취급 작업계획서 빈 서식 · '+jobs[current]);
  };
  el('lp-print').onclick=el('lp-print2').onclick=printPlan;
  // The stage and trade dimensions are independent. Each inspection lot retains its own readings.
  const phases={all:'전체 절차',plan:'착공 전',start:'작업 착수',monitor:'시공·검측',restart:'보완·재검측',close:'종료·준공'};
  const process=[
    ['plan','검측 시점 협의','설계도서·시방서와 검사·시험계획을 대조합니다. 매몰 전 확인점, 입회자, 계측기와 촬영 위치를 정합니다. 감리 대상은 D−4 감리활동 현장계획서 제출, D−3 회신 확인, D−1 배치계획서와 작업통보서 발행·승인을 확인합니다.'],
    ['start','입회와 안전 확인','승인 배치도·실제 인원·QR과 TBM을 확인합니다. 계측기 번호·교정 상태, 접근로·사다리·방호를 대조합니다. 현장에서 직접 재기 전에는 장비와 작업을 멈추고 안전 상태를 확인합니다.'],
    ['monitor','시공사 자체점검','시공관리책임자가 먼저 검사합니다. 시공품질 검사표의 시공자란을 작성하고 검측목록과 함께 검측요청서(2-6호)에 붙여 책임감리원에게 제출합니다.'],
    ['monitor','감리 확인검측','책임감리원이 요청 내용을 검토하고 원칙적으로 시공관리책임자 입회하에 확인합니다. 시공자·감리자 칸에 각각 기록하고 검사표를 결과통보서(2-6호)에 붙입니다. 덮으면 볼 수 없는 부분은 다음 공정 전에 확인합니다.'],
    ['restart','부적합 관리','△·×는 부적합사항 발행·관리대장에 번호, 장소, 지적일, 내용과 조치를 남겨 결과통보서에 첨부합니다. 불합격 사항은 감리일지·보고서에도 기록합니다. 보완 후 재검측 일자·항목·측정값·결과와 감리원 확인을 남깁니다.'],
    ['close','기록과 인계','검측대장(2-5호)과 목록, 사진대장(2-7호), 검사 종합표·부적합대장을 정리합니다. 검측목록은 시공사와 감리업자가 각 1부 보관합니다. 매몰부 사진과 검측기록, 시험 성적, 변경도면을 기성·준공 자료와 대조합니다.']
  ];
  const inspections={
    pipe:['관로','긍장 30 m마다 1회 + 관종·규격·배열·깊이·굴곡 등 조건 변경 지점마다','굴착 후, 관을 덮기 전, 각 층 다짐 후와 보호판 매설 전','검측봉 눈금·관 배열과 이격, 횡단부·매설물 보강, 접속부 방수, 전 공수 도통시험','120',
      '굴착 깊이|m|★','굴착 폭·바닥 고르기|m|☆','관종·단수·좌우 간격|mm|','굽힘반경|m|☆','이음관·방수·고정|상태|☆','층별 다짐도|%|★','고압 보호판과 관 상단 이격|mm|★','저압 표지시트와 관 상단 이격|mm|★','보호판·표지시트 폭|mm|☆','도통시험 결과·공수|공|'],
    body:['맨홀','맨홀마다 1회 · 개소 번호별로 구분','기초 타설 전, 하부 블록 안착 후, 접합·접지 매몰 전과 덮개 설치 후','기초와 수평, 인양점, 접합면과 관로구, 접지저항 계기와 측정 위치, 덮개 고정·돌출','122',
      '굴착 깊이|m|★','굴착 저폭|m|☆','기초 재료·두께|mm|','하부 블록 수평·접합면|상태|','앵커·와이어로프 규격|mm|','접지저항|Ω|★','덮개 고정볼트 수·방향|개|★','뚜껑 높이차·수평|mm|☆','관로구 침하방지·굴곡|상태|☆'],
    pull:['케이블 포설','관로는 포설 시점·구간별 1회, 전력구는 조장 단위 1회. 접속은 개소마다 1회','포설 전 배치와 무인 상태, 포설 중 장력계 기록, 정지·장력 제거와 출입허가 확인 후 실측','드럼·장력계·보호관·롤러, 여유장·곡률, 절단부 방수, 접속·접지와 시험 장면','123',
      '인입·인출구 보호와 통신|상태|☆','포설 속도|m/min|','허용 포설장력·최대 계기값|kgf|☆','접속 여유장|m|','맨홀 오프셋|mm|☆','최소 굽힘반경|mm|☆','회선 간격·배열·크리트|mm|','접지저항·구간 길이 환산|Ω/km|★','잔재 절단면 방수|상태|'],
    electric:['접속·기기','접속 개소마다 1회, 변압기·기기마다 1회','설치 전 기초, 압축·접지 은폐 전과 시험 완료 시','접속자 자격, 다이스·압축·중성선, 기초 수밀, 식별표·외함, 상확인·저항 및 시험 성적서','124',
      '기초대 노출 높이|mm|★','관로 연결부 수밀|상태|☆','볼트·케이블 곡률·엘보 장력|상태|☆','개폐기 상 확인|결과|☆','변압기 권선저항·측정단자|Ω|★','기기 접지저항|Ω|★','다이스·접속 압축 횟수|회|☆','절연내력 시험 성적|문서|☆'],
    low:['저압선로','설비·구간과 접속 개소를 구분해 해당 검측 단위 적용','접속함과 입상관 마감 전, 방수 및 전기시험 시','자재 규격, 방수·절연 처리, 접속함 높이와 접지·누설 측정 및 기기 식별','125',
      '저압선 규격·중성선|㎟|☆','접속함 방수·절연처리|상태|☆','접속함 접지저항|Ω|★','누설전류|mA|★','대지 유기전압|V|★','입상관 접속과 접지저항|Ω|★'],
    bore:['지향성 압입','관로의 검측 단위와 승인된 압입 시공·시험계획 확인','부지 조성, 경로·확공·세척, 융착과 보호관 인입 전후','노선 측량·장애물, 로드·확공기, 압력 기록, 융착 결과와 인입 완료','121',
      '경로 측량·장비 지반|상태|☆','비트·로드·펌프 연결|상태|☆','확공 속도·수압·혼합액|계기|☆','확공기 마모·세척|상태|☆','보호관 융착·인입|기록|☆','폐기물 처리·정리|증빙|'],
    traffic:['포장복구','1일 포장 단위(30 m 이내) 1회 · 구간이 길면 나누어 기록','복구 전 기층 확인, 층별 다짐 후, 포장 완료·통행 개방 전','복구 폭·두께와 층별 상태, 시험 결과, 맨홀 주변 단차, 잔여 방호와 최종 전경','95 · 설계 및 도로관리청 조건',
      '복구 길이·폭|m|','기층·표층 두께|mm|','층별 다짐 시험|%|','맨홀부 단차·균열|mm|','차선·보행로·통제 해제|상태|']
  };
  const qiKey='underground-safety:inspection';
  function readQi(){
    const saved=keep.read(qiKey),out={};
    if(!saved||typeof saved!=='object')return out;
    for(const key of Object.keys(inspections)){
      if(!Array.isArray(saved[key]))continue;
      const lots=saved[key].filter(item=>item&&typeof item==='object').map(item=>{
        const rec={};
        for(const [k,v] of Object.entries(item)){
          if(k==='custom'&&Array.isArray(v))rec.custom=v.filter(x=>typeof x==='string').map(x=>x.replaceAll('|','')+'||');
          else if(typeof v==='string'&&/^[a-zA-Z]+\d*$/.test(k))rec[k]=v.slice(0,800);
        }
        return rec;
      });
      if(lots.length)out[key]=lots;
    }
    return out;
  }
  const records=readQi();
  let qiStale=false;
  const saveQi=()=>{
    const note=el('qi-saved');
    if(qiStale)return;
    const ok=keep.write(qiKey,records);
    if(note)note.textContent=ok?'이 기기에 자동 저장됩니다.':'이 브라우저에서는 저장되지 않습니다. 새로고침 전에 인쇄하거나 PDF로 저장하세요.';
  };
  window.addEventListener('storage',e=>{if(e.key===qiKey&&e.newValue){qiStale=true;lockQi();}});
  function lockQi(){
    for(const box of qbox.querySelectorAll('input,select,textarea,button'))box.disabled=!box.matches('#qi-lots,#qi-print2');
    const note=el('qi-saved');
    note.classList.add('qi-stale');
    note.innerHTML='다른 창에서 검측 기록이 바뀌어 이 창에서는 입력을 잠갔습니다. <button type="button" class="button" id="qi-reload">새로고침</button>';
    el('qi-reload').onclick=()=>location.reload();
  }
  let trade='pipe',phase='all',lot=0;
  const getSet=()=>records[trade]??=( [{date:workDate.value}] );
  const qdata=()=>getSet()[lot];
  const qbox=el('qi-data');
  const qTabs=el('qi-types');
  function flow(){
    shareField.hidden=true;shareFeedback.textContent='';
    el('qi-stages').innerHTML=switches(phases,phase,'data-phase');
    el('qi-flow').innerHTML=process.map(([key,title,action],i)=>{
      const num=String(i+1).padStart(2,'0');
      return phase==='all'||phase===key?'<article><h3><small>'+num+'</small>'+title+'</h3><p>'+action+'</p></article>':'';
    }).join('');
    el('qi-flow').insertAdjacentHTML('beforeend','<div class="qi-safe"><b>직접 검측 전 작업 정지</b>　장비 가동 중에는 안전구역에서 계기·기록으로 확인합니다. 포설 중 맨홀 진입을 금지하며, 정지·잔류에너지 통제 후 출입절차를 다시 확인합니다. 감리업무일지(2-3호)와 일일 체크리스트(2-4호)는 작업 후 7영업일 이내 한전 파트너스에 입력합니다.</div>');
  }
  const verdict={'':'미확인',ok:'○ 적정',fix:'△ 사후보완',redo:'× 재시공',na:'비대상'};
  const overall={'':'판정 대기',pass:'합격',fail:'불합격'};
  function qInput(k,name,kind='text',hint='') {
    const value=qdata()[k]??'';
    const attr=' data-q="'+k+'" aria-label="'+safe(name)+'" autocomplete="off"';
    if(typeof kind==='object')return '<select'+attr+'>'+options(kind,value)+'</select>';
    if(kind==='memo')return '<textarea'+attr+' maxlength="800" rows="2" placeholder="'+hint+'">'+safe(value)+'</textarea>';
    return '<input type="'+kind+'"'+attr+' maxlength="160" placeholder="'+hint+'" value="'+safe(value)+'">';
  }
  const qField=(key,label,type,hint)=>'<label class="df"><span>'+label+'</span>'+qInput(key,label,type,hint)+'</label>';
  const qInfo=[['project','공사명'],['area','구간·개소·측점'],['serial','검측대장·요청 번호'],['drawing','기준 도면·시방'],['tool','계측기·교정일'],['builder','시공관리책임자'],['inspector','확인 감리원'],['sent','결과 통보일','date']];
  const corrective=[['defect','부적합 번호·장소·지적일'],['action','시정 내용·조치일'],['retest','재검측일','date'],['confirm','재검측 항목·실측·결과·확인자']];
  function recordRows(){
    return [...inspections[trade].slice(5),...(qdata().custom||[])];
  }
  function reviewQi(){
    const d=qdata();
    const rows=recordRows();
    const bad=[],need=[];
    let answered=0;
    rows.forEach((r,i)=>{
      const a=d['a'+i],b=d['b'+i],s=d['site'+i],t=d['read'+i],c=d['spec'+i],p=d['photo'+i];
      if(['fix','redo'].includes(a)||['fix','redo'].includes(b))bad.push(i+1);
      const numeric=r.endsWith('|★')&&((a!=='na'&&!/[0-9]/.test(s||''))||(b!=='na'&&!/[0-9]/.test(t||'')));
      const missing=numeric||!a||!b||!c||!p||(a!=='na'&&!s)||(b!=='na'&&!t)||((a==='na')!==(b==='na'));
      if(missing)need.push(i+1);else answered++;
    });
    const issue=bad.length>0;
    const headerMissing=qInfo.slice(0,7).filter(([k])=>!d[k]).length||!d.date;
    const problems=[];
    if(headerMissing)problems.push('기본 정보 미작성');
    if(need.length)problems.push('미작성·수치 누락·불일치 '+need.join(', ')+'번');
    if(issue)problems.push('보완·재시공 '+bad.join(', ')+'번');
    if((issue||d.result==='fail')&&corrective.some(([k])=>!d[k]))problems.push('부적합대장·재검측 기록 확인');
    const canPass=!headerMissing&&!issue&&!need.length&&rows.some((_,i)=>d['b'+i]==='ok');
    if(d.result==='pass'&&!canPass){d.result='';qbox.querySelector('[data-q=result]').value='';}
    qbox.querySelector('[data-q=result] option[value=pass]').disabled=!canPass;
    el('qi-summary').textContent='기록 '+answered+' / '+rows.length+'건　'+(problems.join(' · ')||(!canPass?'검측 대상 확인':'기재사항 확인 · 최종 판정은 감리원 책임'));
    el('qi-summary').className=issue?'qi-safe bad':'qi-safe';
    for(const input of qbox.querySelectorAll('.qi-line select'))input.dataset.status=input.value;
    return {problems,canPass};
  }
  const tradeNames=Object.fromEntries(Object.entries(inspections).map(([key,arr])=>[key,arr[0]]));
  const legend='★ 측정치 기록　☆ 필수 확인　○ 적정　△ 사후보완　× 재시공';
  const headings=['검사항목 · 단위','설계·시방 기준','시공자 실측·확인','자체점검','감리원 실측·계측','확인검측','사진·성적서 번호'];
  function showQi(){
    const [name,freq,when,photos,page]=inspections[trade],d=qdata();
    el('qi-date').value=d.date||'';
    shareField.hidden=true;shareFeedback.textContent='';
    qTabs.innerHTML=switches(tradeNames,trade,'data-trade');
    const controls='<div class="qi-control"><strong>'+name+' 검측</strong><select aria-label="검측 기록 선택" id="qi-lots">'+options(Object.fromEntries(getSet().map((entry,i)=>[String(i),(i+1)+'차 기록 · '+(entry.area||'위치 미입력')])),String(lot))+'</select><button class="button" id="qi-add">＋ 구간·개소 추가</button><button class="button" id="qi-clear">검측 기록 지우기</button><small><span id="qi-saved">이 기기에 자동 저장됩니다.</span> 공용 기기에서는 인쇄한 뒤 지우세요.</small></div>';
    const guide='<div class="qi-guide"><div><b>검측 단위</b>'+freq+'</div><div><b>확인 시점</b>'+when+'</div><div><b>사진·증빙</b>'+photos+'</div></div>';
    const meta='<div class="df-grid">'+qInfo.map(x=>qField(...x)).join('')+'</div>';
    const table=recordRows().map((row,i)=>{
      const [item,unit,flag]=row.split('|');
      const ref=flag==='★'?'측정치':'값·결과';
      const cell=(k,j,type,hint)=>'<label><span>'+headings[j]+'</span>'+qInput(k+i,item+' '+headings[j],type,hint)+'</label>';
      return '<div class="qi-line"><b><em>'+(i+1)+'</em> '+flag+safe(item)+' <small>'+safe(unit)+'</small></b>'+
        cell('spec',1,'text','기준·근거')+cell('site',2,'text',ref)+cell('a',3,verdict)+cell('read',4,'text',ref)+cell('b',5,verdict)+cell('photo',6,'text','번호·제외 사유')+'</div>';
    }).join('');
    qbox.innerHTML=guide+controls+meta+
      '<div class="qi-tools"><strong>'+legend+'</strong><span>비대상은 양쪽 모두 선택하고 기준과 제외 사유를 기록하세요. 기준서 '+page+'쪽 참조</span></div>'+
      '<div class="qi-line qi-head">'+headings.map(s=>'<b>'+s+'</b>').join('')+'</div>'+table+
      '<div class="qi-control"><input maxlength="60" aria-label="추가 검사항목과 단위" id="qi-extra" placeholder="추가 항목명 (단위)"><button class="button" id="qi-append">＋ 항목 추가</button>'+
      '<button class="button" id="qi-repeat">재검측표 추가</button></div>'+
      '<div class="df-sec"><h3>종합 판정 · 부적합 관리</h3><div id="qi-summary" role="status"></div>'+
      '<div class="df-grid">'+qField('result','감리원 종합 판정',overall)+qField('remarks','특기사항·관련 대장')+qField('sentTo','통보 대상')+qField('ledger','사진대장·일지 번호')+
      corrective.map(x=>qField(...x)).join('')+'</div><p>△·×는 최초 기록을 남기고 재검측표를 추가하세요. 재검측표에는 기본 정보와 검사 기준만 복사합니다. 종합 판정은 감리원이 별도로 결정합니다.</p></div>'+
      '<div class="desk-bottom"><button class="button primary" id="qi-print2">이 검측표만 인쇄 · PDF</button></div>';
    reviewQi();
    if(qiStale)lockQi();
  }
  function addLot(repeat){
    const old=qdata(),next={};
    for(const key of ['project','drawing','builder','inspector'])next[key]=old[key]||'';
    if(repeat){
      next.area=old.area||'';
      next.custom=[...(old.custom||[])];
      next.remarks='재검측 · 원 기록 '+(lot+1)+'번 '+(old.serial||'');
      recordRows().forEach((_,i)=>next['spec'+i]=old['spec'+i]||'');
    }else next.date=old.date;
    lot=getSet().push(next)-1;
    saveQi();
    showQi();
    el('qi-date').focus();
  }
  function updateQi(e) {
    const k=e.target.dataset.q;
    if(!k)return;
    const d=qdata();
    const value=e.target.value.trim();
    if(k!=='result'&&d[k]!==value&&d.result==='pass'){
      d.result='';qbox.querySelector('[data-q=result]').value='';
    }
    d[k]=value;
    if(k==='area')el('qi-lots').options[lot].textContent=(lot+1)+'차 기록 · '+(d.area||'위치 미입력');
    reviewQi();
    saveQi();
  }
  qbox.addEventListener('input',updateQi);
  qbox.addEventListener('change',e=>{
    if(e.target.id==='qi-lots'){lot=Number(e.target.value);showQi();}
    else updateQi(e);
  });
  el('qi-date').dataset.q='date';
  el('qi-date').onchange=updateQi;
  el('qi-date').oninput=updateQi;
  qbox.addEventListener('click',e=>{
    if(e.target.id==='qi-add')addLot(false);
    if(e.target.id==='qi-repeat')addLot(true);
    if(e.target.id==='qi-print2')printQi();
    if(e.target.id==='qi-clear'&&confirm('이 기기에 저장된 모든 공종의 검측 기록을 지웁니다. 되돌릴 수 없습니다.')){
      for(const key of Object.keys(records))delete records[key];
      for(const key of Object.keys(lastLot))delete lastLot[key];
      lot=0;
      keep.drop(qiKey);
      qiStale=false;
      showQi();
    }
    if(e.target.id==='qi-append'){
      const extra=el('qi-extra');
      const value=extra.value.trim().replaceAll('|','·');
      if(!value){extra.focus();return;}
      (qdata().custom??=[]).push(value+'||');
      saveQi();
      showQi();
      qbox.querySelector('[data-q="spec'+(recordRows().length-1)+'"]').focus();
    }
  });
  const lastLot={};
  qTabs.addEventListener('click',e=>{
    if(!e.target.dataset.trade)return;
    lastLot[trade]=lot;
    trade=e.target.dataset.trade;
    lot=lastLot[trade]??0;
    showQi();
  });
  el('qi-stages').addEventListener('click',e=>{if(e.target.dataset.phase){phase=e.target.dataset.phase;flow();}});
  function printQi(){
    reviewQi();
    const d=qdata(), title='시공품질 검사표 · '+tradeNames[trade], fill=k=>safe(d[k]||'—');
    const line=(array,tag='td')=>'<tr>'+array.map(val=>'<'+tag+'>'+val+'</'+tag+'>').join('')+'</tr>';
    const meta=items=>'<section class="record-section"><dl>'+items.map(([key,label])=>'<div><dt>'+label+'</dt><dd>'+fill(key)+'</dd></div>').join('')+'</dl></section>';
    const table='<table><thead>'+line(headings,'th')+'</thead><tbody>'+recordRows().map((r,i)=>{
      const [name,unit,flag]=r.split('|');
      return line([(i+1)+'. '+flag+safe(name)+' '+safe(unit),fill('spec'+i),fill('site'+i),verdict[d['a'+i]||''],fill('read'+i),verdict[d['b'+i]||''],fill('photo'+i)]);
    }).join('')+'</tbody></table>';
    printOnly('<h1>'+title+'<small>현장 기록 '+(lot+1)+'　작업일 '+fill('date')+'</small></h1>'+
      meta(qInfo)+'<p>'+inspections[trade][1]+'　'+legend+'</p>'+table+
      '<p class="record-hold"><b>감리원 종합 판정　'+overall[d.result||'']+'</b>　'+safe(el('qi-summary').textContent)+'</p>'+
      meta([['remarks','특기사항'],['sentTo','통보 대상'],['ledger','사진대장·일지'],...corrective])+
      '<p>감리업무 수행기준 22차 참조 · 현장 보조 기록용. 검측요청서와 결과통보서, 시공품질 검사표, 사진대장 및 해당 부적합 관리대장을 공식 서식에 반영합니다.</p>'+
      '<div class="signs">시공관리책임자　　　　　　　　　 (서명)　　　　 감리원　　　　　　　　　　 (서명)</div>',title);
  }
  el('qi-print').onclick=printQi;
  // Each callout is paired with one field observation and one evidence request.
  const scenes={
    space:['맨홀 앞','진입 전 · 개구부와 밀폐공간','#09675f','정오표 27~28쪽 · 12월 Guide 69~71·74쪽','허가·측정값·환기·감시인·구조체계 중 하나라도 불확실하면 들어가지 않습니다. 이상 시 즉시 대피하고 무보호 구조 진입을 금지합니다.','방호 전경, 서명한 허가서, 시각별 측정값, 환기와 구조장비','DAY-022',
      [108,144,'방호부터 설치','전용 개방기로 열고 덮개는 움직이지 않게 거치합니다. 개구부 전체에 견고한 추락 방호를 유지하고 보행로를 분리합니다.'],
      [255,33,'구조 준비와 고정 사다리','구조용 삼각대·회수장치, 구조용 호흡보호구와 연락체계를 확인합니다. 고정 사다리로 출입하고 케이블·행거를 밟지 않습니다.'],
      [77,249,'깨끗한 외기 공급','배기원과 흡입구를 분리하고 사각지대까지 환기합니다. 12월 Guide의 작업 전 30분과 작업 중 연속 환기를 적용하고 실제 공기 상태를 검증합니다.'],
      [413,72,'허가·공기 측정','승인·서명한 허가서와 점검표를 게시합니다. 지정 측정자가 허가 전·진입 직전·중단 후 재개 전에 산소·CO₂·H₂S·CO·가연성가스 등을 측정·평가하고 기록합니다. 산소 18% 이상 23.5% 미만, CO₂ 1.5%·CO 30 ppm·H₂S 10 ppm·가연성가스 폭발하한 10% 미만이어야 들어갑니다.'],
      [511,124,'지상 감시인 전담','출입자와 시각을 기록하고 무전 교신·경보와 비상연락을 확인합니다. 작업자는 측정기를 휴대합니다. 감시인은 자리를 비우거나 다른 일을 겸하지 않습니다.']],
    truck:['작업차량','정차 · 지지와 후진 준비','#9c490e','정오표 5~6·10~11·26쪽 · 12월 Guide 64쪽','지반 침하, 받침판 들뜸, 인터록 무력화, 유도자 시야 단절 시 정지합니다. 지지장치를 편 상태로 이동하지 않습니다.','양측 전 바퀴와 고임목, 전개 폭, 받침판 접지, 장비번호와 안전장치 시험 기록','EQP-022',
      [140,237,'주차 후 구름 방지','주차제동 후 모든 바퀴 앞뒤에 해당 규격 고임목을 밀착합니다. 이동 준비를 마친 뒤 연결줄이나 후크 공구로 회수합니다.'],
      [412,242,'지반과 받침판','경계석·공동·굴착 단부를 피합니다. 지지력과 반력을 검토하고 받침판 전면이 지면에 닿는지, 장비가 수평인지 확인합니다.'],
      [306,169,'아웃트리거 조작','2인 1조로 협착 구역을 비우고 실제 인출량을 제원표와 맞춥니다. 오토홀더 해제와 스위치 상태를 확인하고 인터록 우회를 금지합니다.'],
      [209,74,'장비와 운전자','차량·조종자격과 검사 유효성, 권과·과부하 방지, 비상정지와 제동 기능을 확인합니다. 활선 근접 시 승인된 방호·접지 계획도 대조합니다.'],
      [531,119,'후진은 별도 단계','후방센서·카메라·경보음을 확인합니다. 지지장치 회수와 이동 준비 후 후진 동선을 비우고 운전자가 볼 수 있는 안전한 측방에서 유도합니다.']],
    lift:['중량물','훅·슬링 상세 · 직관 예시','#6a3aab','정오표 10~11·14~15·29쪽 · 12월 Guide 113~114쪽','줄 쏠림·흔들림, 손상, 하중 불명, 통제선 침범, 신호 단절 시 즉시 중지하고 안전하게 내린 뒤 재검토합니다.','제원표 해당 행, 하중 근거, 태그·핀·걸쇠 근접 사진과 인양 경로 전경','SUB-013',
      [82,81,'장비와 계획 일치','실제 인양물·장구 자중, 붐 길이, 작업경로상 반경·인출량, 지반을 확인합니다. 현장에서 장비·사람 이동 경로와 통제선을 계획도에 표시합니다.'],
      [315,49,'훅과 집합부','해지장치가 닫히고 정상 복귀하는지 확인합니다. 집합구 정격과 훅 안착, 샤클 핀의 완전 체결·풀림 방지를 점검합니다.'],
      [172,126,'두 지지점과 결속','그림은 직관 한 본의 개념도입니다. 지정 위치, 중심·미끄럼 방지, 각도별 장력과 실제 걸이법 허용값을 대조하고 찢김·마모·소선 파단을 점검합니다.'],
      [442,205,'하부와 선회 구역 비움','작업지휘자와 양중 신호수를 정하고 하부·측방·선회 경로를 비웁니다. 시험 인양으로 균형과 지지 상태를 확인합니다.'],
      [205,255,'안착 후 해체','받침대·고임목을 먼저 두고 안정된 안착과 구름 방지를 확인한 뒤 해체합니다. 손·발을 관 아래에 넣지 않습니다.']],
    dig:['관로 굴착','터파기 · 매몰 전 검측','#a1450e','정오표 10·13·29쪽 · 12월 Guide 113~114·134~135쪽','예상하지 못한 매설물, 지반 균열·용수, 흙막이 변형, 작업반경 내 접근이 있으면 중지·대피하고 조치 후 재확인합니다.','매설물 표시, 흙막이·이격과 전경, 관 배열·눈금이 보이는 매몰 전 실측','EXC-002',
      [428,222,'매설물 선확인','도면·관리자 협의와 탐사·시험굴착 결과를 현장 표시와 대조합니다. 기존 케이블·가스관 방호와 지지 상태를 확인합니다.'],
      [134,69,'장비 회전반경 통제','장비와 굴착단 이격·지지를 검토하고 버킷 잠금과 후방장치를 확인합니다. 유도자는 운전자 시야 안, 회전·이동 범위 밖에 섭니다.'],
      [330,150,'개구부와 우회로','견고한 방호와 경고 표시, 야간 시인성을 확보하고 보행자·차량 동선과 안전한 출입설비를 분리합니다.'],
      [206,253,'붕괴와 침수 방지','지반과 깊이에 맞는 승인 구배 또는 흙막이·버팀을 적용합니다. 굴착토·자재를 가장자리에 쌓지 않고 배수와 변형을 점검합니다.'],
      [353,267,'덮기 전에 확인','장비를 정지하고 안전을 확보한 뒤 관 간격·깊이·굽힘과 접합을 검측합니다. 층별 다짐과 보호판·표지시트 이격을 기록합니다.']],
    pull:['케이블 포설','드럼 → 맨홀 → 윈치','#135eac','정오표 27~28쪽 · 포설 사례 DAY-011~015 · 감리기준 123쪽','내부 인원 미확인, 무전 두절, 이상 장력이나 이탈이 발생하면 구동을 멈춥니다. 정지·잔류장력 통제·허가 재확인 전 진입하지 않습니다.','드럼 고정, 인입부 보호, 구간별 퇴거 확인과 무전 시험, 장력계 최고값','DAY-011',
      [51,69,'드럼 지지와 제동','드럼 한 통을 허용하중에 맞는 포설대에 안착하고 축 이탈 방지와 제동을 확인합니다. 운반 치구와 회전용 지지대를 구분합니다.'],
      [163,180,'인입부 보호','롤러·활차·보호관 위치와 고정, 굽힘반경과 포설축을 대조합니다. 회전부와 팽팽한 선 안쪽을 비웁니다.'],
      [267,257,'모든 구간 내부 무인','맨홀·전력구마다 작업자와 공구 철수를 확인합니다. 출입구를 지키고 확인 신호가 모두 모인 후 구동합니다.'],
      [400,80,'한 신호로 구동','드럼 측·중간·윈치 측 무전을 시험하고 지휘자와 정지 신호를 통일합니다. 이상 신호는 즉시 정지로 처리합니다.'],
      [500,189,'윈치와 장력 기록','윈치 고정, 장력계 상태와 허용 포설장력 근거를 확인합니다. 속도와 최대 실측값을 기록하고 장력선 주변 접근을 막습니다.']],
    electric:['전기·휴전','지상기기 · 정전작업 확인','#ac2848','정오표 2~4·26·29쪽 · 안전보건규칙 제319조','설비번호 불일치, 역송 가능성, 검전 결과 불명확, 인접 충전부 방호 미흡 시 접근·조작을 중지합니다.','승인 범위, 대상 식별, 잠금·표지, 검전과 접지 기록 및 복전 전 인원 대조','DAY-026',
      [109,73,'대상 설비 특정','유자격자가 승인된 조작표와 도면을 대조합니다. 회선·기기 번호, 양단과 분기, 발전기 등 모든 전원과 역송 가능성을 확인합니다.'],
      [232,121,'전원 차단과 잠금','승인 절차에 따라 모든 해당 전원을 차단·개방하고 차단점에 잠금장치와 꼬리표를 설치합니다. 임의 조작을 막습니다.'],
      [334,85,'잔류전하와 검전','축적 전하를 안전하게 방전하고 해당 전압에 맞는 검전기로 정전 상태를 확인합니다. 표시등이나 외관만으로 판단하지 않습니다.'],
      [362,222,'접지와 인접부 방호','유도·역송 등 위험에 대한 단락접지와 인접 충전부 방호를 승인 절차대로 확인합니다. 기기 운반은 별도 인양계획과 지정 인상점을 확인합니다.'],
      [510,100,'보호구와 복전 관리','방염복·안전모·절연안전화, 조작용 보안면과 전압에 맞는 보호구를 확인합니다. 작업 종료 후 인원·공구·접지·잠금 해제를 절차대로 확인하고 승인 후 복전합니다.']],
    traffic:['교통·복구','접근부 · 작업 구획 · 보행로','#116687','정오표 12~13·29쪽 · 감리기준 95쪽','보행자와 차량 동선이 겹치거나 신호가 상충하고, 야간 경고가 보이지 않거나 단차가 남으면 개방을 보류합니다.','양방향 진입 시야, 보행 우회로 연속성, 신호수와 야간 등화, 최종 복구면','DAY-024',
      [75,147,'전방 예고','승인 통제계획에 맞춰 차량이 접근하는 쪽부터 공사안내와 감속·우회 표지를 둡니다. 곡선·교차로에서는 운전자 시야를 확인합니다.'],
      [185,72,'교통신호수 전담','완화구간 시작점과 일방향 차단 시 양 끝의 배치를 확인합니다. 안전모·안전화·반사 조끼, 신호봉·무전기·호각을 갖추고 다른 업무를 겸하지 않습니다.'],
      [296,148,'작업 구역 분리','도류시설로 차량을 유도하고 견고한 칸막이와 추락 방호로 굴착 구역을 분리합니다. 야간에는 경고등과 점멸등을 확인합니다.'],
      [398,251,'끊기지 않는 보행로','보행자가 차도나 작업구역으로 넘어가지 않고 이동하는지 양쪽에서 직접 걸어 봅니다. 자재와 차량 출입 동선을 분리합니다.'],
      [479,143,'복구와 개방 승인','맨홀 덮개·고정 상태, 포장 단차, 다짐·표시와 잔재물 제거를 확인합니다. 인원과 장비 철수를 확인한 뒤 승인된 순서로 통제를 해제합니다.']]
  };
  function siteDrawing(key){
    const [title,,color,,,,,...points]=scenes[key];
    const ink='#233f58',amber='#ffba35',red='#b33128',blue='#2575bf',pale='#d7e5ed',white='#fff',steel='#748ca4';
    const r=(x,y,w,h,fill,rx=3,stroke=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.7"/>';
    const p=(d,stroke=ink,w=2,fill='none',dash='')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'" stroke-dasharray="'+dash+'"/>';
    const c=(x,y,r,fill=ink,stroke=ink,w=1.7)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
    const t=(x,y,str,fill=ink,size=14)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" text-anchor="middle" font-weight="750">'+str+'</text>';
    const g=(x,y,art,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>';
    const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const wheel=(x,y,s=1)=>g(x,y,c(0,0,22,ink)+c(0,0,14,'#9eb3c5')+c(0,0,6,white)+rep(6,i=>c(9*Math.cos(i*Math.PI/3),9*Math.sin(i*Math.PI/3),1.3,ink)),s);
    const cone=(x,y,s=1)=>g(x,y,p('M-10 0L-2 -28H2L10 0Z',ink,1.5,'#ed602c')+p('M-5 -10H5M-3 -18H3',white,4)+r(-13,0,26,4,ink),s);
    const rail=(x,y,w,h=49)=>g(x,y,rep(Math.ceil(w/24),i=>p('M'+(i*24)+' 0v-'+h,steel,2))+p('M0 0h'+w+'v-'+h+'H0Z',ink,3)+p('M0 -'+(h-5)+'h'+w+'M0 -6h'+w,amber,8)+p('M0 -'+(h-5)+'h'+w+'M0 -6h'+w,ink,7,'none','12 12'));
    const tag=(x,y,w,s,bg=ink)=>g(x,y,r(-w/2,-13,w,25,bg,4,bg)+t(0,5,s,white,14));
    const radio=(x,y)=>g(x,y,p('M-5 -11v-12',ink,3)+r(-8,-11,16,26,ink)+r(-6,-7,12,8,'#7fdeb8')+p('M-4 5h7m-7 4h7',white,1.5)+p('M0 -22q13 2 10 12M4 -30q17 4 14 19',blue,2.5));
    const worker=(x,y,s=1,flag=false)=>g(x,y,
      p('M-8 -41L-10 -5h-8M7 -41L10 -5h7',ink,10)+p('M-10 -34l-1 21M8 -34l2 21',blue,6)+
      p('M-8 -67l-16 17 8 14M10 -66l12 14 8 -17',ink,9)+
      p('M-18 -39l3 5M30 -67l1 -5',amber,7)+r(-15,-73,30,37,'#f67a25',6)+
      p('M-11 -69L-3 -51H3L11 -69M-14 -44H14','#fbf4a0',5)+
      c(0,-85,12,'#f2c79d')+p('M-14 -87q0 -18 14 -18q14 0 14 18Z',ink,2,amber)+p('M-17 -86h34',ink,4)+p('M-10 -84l5 9h10l5 -9',ink,1.6)+
      (flag?p('M31 -69l7 -30',red,7)+p('M35 -83l3 -14','#ff806a',4):radio(30,-75)),s);
    const drum=(x,y,s=1)=>g(x,y,c(0,0,49,'#c58a4b')+c(0,0,41,'#ffcf94')+rep(8,i=>p('M0 0L'+(38*Math.cos(i*Math.PI/4))+' '+(38*Math.sin(i*Math.PI/4)),'#bd874f',2))+c(0,0,15,steel)+p('M-40 68L0 0L40 68M-49 68H49',ink,8)+c(0,0,7,white),s);
    const ground=y=>p('M12 '+y+'H548',ink,2)+r(12,y+2,536,286-y,'#e7eef5',1,'none');
    const chocks=(x,y)=>g(x,y,p('M-36 1h18v-11ZM36 1H18v-11Z',ink,2,amber));
    const arrow=(x,y,w)=>g(x,y,p('M0 0H'+w+'m-10 -8l10 8 -10 8',blue,4));
    let art='';
    if(key==='space'){
      art=ground(210)+r(179,210,116,77,'#30445c',1)+p('M179 287v-78h116v78','#9aabb8',5)+
        r(44,151,65,58,amber,8)+c(76,180,24,white)+rep(6,i=>p('M76 180l'+(19*Math.sin(i*Math.PI/3))+' '+(19*Math.cos(i*Math.PI/3)),steel,5))+
        p('M109 180H173Q199 180 199 203V270',ink,21)+p('M109 180H173Q199 180 199 203V270','#3a97dd',17)+p('M109 180H173Q199 180 199 203V270','#a9def9',16,'none','3 7')+
        p('M195 266l4 7 4 -7',white,3)+arrow(16,180,20)+t(72,280,'외기 흡입')+
        p('M247 123L269 286M269 123L291 286',ink,5)+rep(11,i=>p('M'+(249+i*1.86)+' '+(138+i*14)+'h21','#b8c7d2',4))+
        p('M153 206L236 48L323 206M236 48L271 179',ink,8)+p('M153 206L236 48L323 206M236 48L271 179',amber,4)+
        r(226,40,20,17,amber)+c(236,59,6,steel)+p('M236 64V247',ink,2)+c(236,245,5,amber)+r(181,103,25,31,steel)+p('M187 114h-15v10',ink,3)+
        rail(134,208,207,55)+r(203,171,73,24,white)+t(239,188,'출입 통제',red,13)+
        p('M382 177V206',ink,5)+r(352,85,62,94,white)+r(356,89,54,23,blue,2,blue)+t(383,105,'허가서',white,13)+p('M358 119h48m-48 8h29m-29 27h43m-43 10h34',steel,2)+
        worker(464,208,1.03)+r(350,225,64,44,amber,6)+r(357,232,49,21,'#ccf0f0')+t(381,247,'5종',ink,14)+t(463,65,'지상 감시인')+t(383,285,'농도 측정')+cone(517,233);
    }
    if(key==='truck'){
      art=ground(214)+r(45,142,363,35,blue)+r(45,174,363,16,ink)+
        p('M47 165v-40l30 -47h70v87Z',ink,2.5,'#dceaf5')+p('M59 123l23 -37h49v37Z',ink,2,'#75b3db')+p('M95 86v37M126 134h-12',ink,3)+
        r(61,73,55,6,amber)+r(50,147,24,13,amber)+r(400,155,12,18,'#f06549')+
        r(160,122,65,35,steel)+r(182,92,42,35,amber)+p('M202 109L350 127h49',ink,21)+p('M202 109L350 127h49',amber,16)+c(201,109,9,steel)+
        r(244,109,86,32,white)+t(287,130,'안전장치',blue)+
        [100,252,345].map(x=>wheel(x,192)+chocks(x,213)).join('')+
        [158,396].map(x=>r(x-10,149,20,51,amber)+r(x-5,195,10,12,steel)+r(x-20,204,40,5,ink)+r(x-25,209,50,6,'#d5a166')).join('')+
        p('M414 147q18 8 2 18M420 139q27 14 3 34',blue,3)+worker(490,211,.97,true)+tag(480,53,112,'후진 시 유도')+
        t(271,260,'전개량 · 인터록 확인')+t(108,273,'전 바퀴 앞뒤')+t(438,275,'전면 밀착');
    }
    if(key==='lid'){
      art=ground(194)+rail(29,185,110,60)+cone(23,214)+worker(75,178,.86,true)+
        tag(105,33,145,'통행 우회 · 방호')+r(169,157,154,48,steel,21)+r(169,143,154,49,pale,25)+
        r(192,157,14,13,ink)+r(285,157,14,13,ink)+
        p('M164 88h161M198 89v80h11M292 89v80h-11',ink,10)+p('M164 88h161M198 89v80h11M292 89v80h-11',amber,6)+
        t(273,67,'전용 키')+t(246,228,'키홈 잠금')+p('M353 104H523V196H353Z',blue,2,white,'6 5')+
        r(371,141,132,35,steel,16)+r(371,133,132,35,pale,16)+r(361,145,10,21,amber)+r(503,145,10,21,amber)+t(438,124,'안정된 거치')+
        tag(413,67,109,'복구·잠금')+t(279,272,'개구부 주변 방호 유지 · 내부 진입은 별도 절차');
    }
    if(Object.hasOwn(whole,key)){
      // Overhead routing sketch. The numbered inspection points correspond to the five checks.
      const pipe=key==='straight',drumLoad=key==='drum';
      const label=key==='pipe'?'코일 안착 · 구속':pipe?'관 받침 · 고임':drumLoad?'드럼 안착 · 고임':'기초면 · 굴착부';
      const end=key==='pipe'?g(417,160,spiralPipe(),.85):pipe?r(353,158,125,14,'#a9bdd1',6)+[378,453].map(x=>r(x-4,148,8,34,amber,1)).join(''):
        drumLoad?r(382,139,66,51,ink,2)+rep(8,j=>p('M'+(388+8*j)+' 142v45',steel,4))+[374,449].map(x=>r(x,132,9,65,'#d3a76d')).join('')+p('M362 164H470',white,2,'none','4 4'):
        r(366,128,92,74,'#e2c2a7')+r(374,135,76,60,'#6a584f')+r(382,141,60,48,pale)+r(392,149,40,32,ink);
      art=r(9,10,542,279,'#f9fbfe',6,'none')+t(276,25,'위에서 본 인양 동선 예시',ink,15)+
        r(19,76,472,177,'#fff1e8',10,'none')+p('M20 78H491V254H20Z',red,2,'none','7 5')+
        r(34,105,166,67,'#c0d5e7',8)+r(44,108,40,61,amber,5)+r(52,114,18,49,'#5184a2')+
        [98,177].map(x=>p('M'+x+' 90V193',steel,8)+r(x-14,85,28,9,amber,2)+r(x-14,187,28,9,amber,2)).join('')+
        c(137,140,27,steel)+p('M137 140L276 109',ink,17)+p('M137 140L276 109',amber,12)+c(137,140,10,white)+c(276,109,9,white)+
        tag(124,50,95,'장비 제원')+t(176,222,'지지 지반')+t(274,148,'인양 시작')+
        p('M288 109Q345 109 360 148l-14 -9m14 9 1 -17',color,4,'none','4 5')+t(402,94,'이동 경로',color)+
        end+t(409,218,label)+worker(519,150,.66)+radio(514,64)+t(513,211,'신호수',ink,12)+
        cone(22,253,.8)+cone(491,254,.8)+t(280,278,'통제선 안은 하부와 선회 범위까지 비움',red,14);
    }
    if(key==='lift'){
      art=ground(229)+p('M132 230l41 -81h213l55 81Z','#bd4732',2,'#ffede7','7 5')+
        p('M276 9V26',ink,5)+r(264,16,24,22,amber)+p('M276 38v6c18 0 15 24 0 24c-10 0 -13 -9 -11 -15',ink,6)+p('M265 53l11 -8',blue,3)+
        c(276,69,10,'none',ink,5)+c(276,69,10,'none',amber,3)+p('M203 145l73 -73 73 73',color,6)+
        r(148,151,256,33,'#9ec1da',16)+p('M163 157h221','#d3e7f6',5)+c(165,167,16,'#bfd4e4')+c(165,167,11,'#3a5367')+
        [203,349].map(x=>r(x-5,146,10,42,amber)+c(x,144,5,'#fff5cd')+r(x-31,219,62,9,'#c48441')+p('M'+(x-29)+' 218v-11l13 11m30 0 13 -11v11',ink,3,amber)).join('')+
        r(36,96,79,70,white)+r(47,90,57,10,steel)+t(75,121,'제원표')+p('M44 131h63m-63 11h63m-63 11h63m-41 -22v22m19 0v-22',steel,2)+
        t(272,203,'하부 진입 금지',red)+worker(496,223,.97)+cone(133,228)+cone(435,228)+t(272,280,'받침대 준비')+t(480,75,'양중 신호수')+
        p('M204 144H258M237 144Q237 130 227 121',blue,2)+t(249,132,'θ',blue,16);
    }
    if(key==='dig'){
      art=ground(172)+r(11,176,538,112,'#eddbbd',1,'none')+r(228,172,178,116,'#fffdf8')+
        p('M244 284V169M389 169v115',ink,12)+p('M244 284V169M389 169v115',steel,8)+
        p('M249 201h134',ink,9)+p('M249 201h134',steel,5)+
        [279,317,355].map(x=>c(x,249,16,steel)+c(x,249,11,ink)).join('')+
        r(267,220,100,6,'#e3502c')+c(465,229,19,'#d58b3c')+c(465,229,12,'#f7c36f')+p('M465 197v-47l-18 -8',red,3,'none','4 4')+t(472,276,'표시·방호')+
        r(28,141,122,30,ink,15)+rep(5,i=>c(44+i*22,156,9,steel))+r(41,111,76,30,amber)+r(64,65,49,52,amber)+r(73,72,32,30,'#96c9e6')+
        p('M106 117L178 50l32 69',ink,14)+p('M106 117L178 50l32 69',amber,9)+c(178,50,6,pale)+p('M209 119l-2 18 -24 -3 -8 -15Z',ink,2,steel)+
        rail(222,170,186,41)+worker(510,172,.9,true)+t(492,44,'유도자')+
        p('M20 124Q25 14 127 20Q230 15 222 146',red,2,'none','6 5')+
        tag(110,221,158,'단부 적재 금지','#9b3e13')+t(98,259,'흙막이 단면 예시');
    }
    if(key==='pull'||key==='empty'){
      art=ground(170)+r(200,169,135,117,'#233e57')+r(335,210,89,21,steel)+
        p('M61 124H152Q190 124 213 182Q230 221 264 221H399Q432 218 435 182L453 136H512',ink,10)+
        p('M61 124H152Q190 124 213 182Q230 221 264 221H399Q432 218 435 182L453 136H512','#ffbc42',5)+
        [g(179,141,c(0,0,10,blue)+c(0,0,4,white)),g(215,215,c(0,0,11,blue)+c(0,0,4,white)),g(433,215,c(0,0,11,blue)+c(0,0,4,white))].join('')+
        drum(91,115,.79)+rail(200,169,135,53)+tag(266,146,99,'진입 금지',red)+t(265,196,'전원 퇴거',white)+
        r(457,107,71,46,blue)+rep(8,i=>r(464+i*7,111,6,38,steel,1))+r(443,153,93,15,ink)+
        p('M458 162l-12 28M522 163l12 27',ink,5)+
        r(469,62,51,35,white)+p('M477 88a17 17 0 0 1 34 0',blue,4)+p('M494 88l9 -10',red,3)+
        radio(150,62)+radio(355,62)+p('M168 57H335',blue,2,'none','6 5')+t(253,43,'구간별 회신')+
        t(88,237,'축 고정 · 제동')+t(489,262,'윈치 고정')+arrow(355,193,38);
    }
    if(key==='electric'){
      art=ground(232)+r(129,214,256,17,'#a6b2c0')+r(150,64,214,150,'#b8cfdc')+r(157,70,98,137,'#e0e9ef')+r(261,70,96,137,'#d3dee6')+r(159,41,92,25,white)+t(205,59,'대상 확인')+
        r(171,85,71,24,white)+t(206,102,'회선 ID')+r(177,127,29,33,ink)+p('M192 143v17',amber,5)+
        p('M185 174v-7a8 8 0 0 1 16 0v7',ink,4)+r(179,172,27,21,'#ffaf32')+
        r(214,157,36,37,white)+t(232,174,'조작',red,12)+t(232,188,'금지',red,12)+
        p('M307 103l24 44h-48Z',ink,2,amber)+p('M310 114l-9 13h11l-7 11',ink,3)+
        rep(4,i=>p('M285 '+(170+6*i)+'h48',steel,3))+
        p('M341 195v45m-13 0h26m-21 6h16m-10 6h4','#0f7666',4)+
        r(40,119,72,93,white)+r(54,111,41,14,steel)+rep(3,i=>g(50,143+i*23,p('M0 0l4 4 7 -10','#007754',3)+p('M20 0h27',steel,3)))+
        worker(449,228,1.06)+r(433,138,32,22,'#acd8f3',7)+cone(523,239)+
        tag(316,27,125,'방전 · 검전 확인')+t(385,274,'접지 기록')+t(100,263,'조작표 대조');
    }
    if(key==='traffic'){
      art=r(8,43,544,168,'#667d93',5,'none')+p('M17 190H543M17 60H543',white,3)+
        p('M16 122h525',white,2,'none','24 17')+r(12,223,536,61,'#e2f3f6',4,'none')+
        p('M24 250h315m-16 -8 16 8 -16 8M529 250h-91m16 -8 -16 8 16 8',blue,4)+t(267,276,'보행자 우회 통로')+
        p('M79 153H128Q174 153 200 116T263 82H486',white,4)+p('M475 73l12 9 -12 9',white,4)+
        r(259,118,167,75,'#c9b593')+rail(249,198,187,50)+
        [120,154,186,217,246,302,357,412,445].map((x,i)=>cone(x,i<3?190-i*14:136,.71)).join('')+
        r(24,84,89,33,amber)+t(68,106,'전방 공사')+p('M65 118v19',ink,4)+
        worker(143,86,.66,true)+worker(517,200,.7,true)+
        c(253,145,7,'#ff6829')+c(435,145,7,'#ff6829')+t(360,30,'차량 유도 방향')+tag(349,175,90,'작업 구획');
    }
    return '<svg class="field-art" role="img" aria-label="'+title+' 모범 배치 개념도. 번호별 설명은 점검표에 있습니다." viewBox="0 0 560 300">'+art+
      points.map(([x,y],i)=>'<g data-dot="'+i+'">'+c(x,y,15,color,white,3)+t(x,y+5,i+1,white,16)+'</g>').join('')+'</svg>';
  }
  // The two panels use a common projection. Each observation retains its own report reference.
  const debrief={
    space:['맨홀 진입 전','방호를 먼저 설치하고 출입설비와 측정 기록을 함께 확인합니다.','개구부·사다리·기록을 서로 다른 보고에서 모았습니다. 환기가 작동해도 측정과 구조 준비를 생략할 수 없습니다.',
      ['개구부 방호','맨홀 개구부 주변의 접근 통제가 미흡했습니다.','발을 헛디디거나 통행인이 추락할 수 있습니다.','개방 전에 작업구역을 확보하고 견고한 추락 방호와 통제 출입구를 설치합니다. 보행로를 따로 둡니다.','09.16 · 2쪽','접근 통제 미흡','방호 울타리',[124,154,124,154]],
      ['승강설비','고정 사다리를 철거하고 이동식 사다리를 고정하지 않았습니다.','내려갈 때 사다리가 밀릴 수 있습니다.','승인된 승강설비를 고정하고 상·하단 지지와 미끄럼 방지를 확인합니다. 필요한 추락·구조 장비를 갖춥니다.','09.03 · 4~5쪽','사다리 미고정','고정·지지 확인',[301,162,301,162]],
      ['측정과 구조','맨홀 가스 측정 기록이 빠졌고 자급식 호흡기구도 없었습니다.','진입 가능 여부를 검증하기 어렵고 구조가 늦어집니다.','측정자·위치·시각·수치와 판정을 현장에 기록합니다. 적합한 구조용 호흡보호구와 회수장치를 준비하고 감시인을 배치합니다.','09.22 · 3~4쪽','기록·호흡기구 누락','기록·구조 준비',[485,149,485,149]]],
    truck:['정차 후 지지장치 전개','차량을 먼저 움직이지 않게 한 다음 지지장치를 조작합니다.','세 건 모두 가공 공사 지적이며 지중공사 작업차량에도 똑같이 해당합니다. 차량 고정과 지지장치 전개는 서로 다른 시점입니다. 지지력·반력과 실제 전개 조건을 확인해야 합니다.',
      ['구름 방지','작업차량에 고임목을 설치하지 않았습니다.','정차한 차량이 작업자 쪽으로 밀릴 수 있습니다.','주차제동 후 규격 고임목을 전 바퀴 앞뒤에 밀착합니다. 운전석 반대쪽 바퀴까지 확인합니다.','09.09 · 4~5쪽 · 가공 공사','고임목 없음','전 바퀴 앞뒤 고정',[189,208,189,208]],
      ['지반과 받침','연약지반에서 아웃트리거 받침이 미흡했습니다.','잭이 침하하면 차체가 기울어집니다.','지반·단부 이격을 검토하고 적합한 받침판에 중심을 맞춥니다. 지면과 전면 접촉, 수평과 침하를 확인합니다.','09.09 · 4~5쪽 · 가공 공사','받침판 미흡','지반 검토·전면 밀착',[478,177,478,177]],
      ['조작 순서','고임목 설치와 아웃트리거 전개를 동시에 했습니다.','바퀴와 지지장치 사이에서 손발이 끼일 수 있습니다.','고임목 설치 완료와 인원 이탈을 확인한 뒤 2인 1조로 전개합니다. 조작 전후 신호를 맞추고 인터록을 확인합니다.','09.29 · 5~6쪽 · 가공 공사','동시 조작','고정 후 전개',[334,87,334,87]]],
    lift:['인양 직전 · 훅과 슬링','해지장치가 닫히는지 확인하고 손상된 용구는 인양 전에 격리합니다.','9월 28일 보고(가공 공사)의 훅 개방 고정과 조치 후 사진을 참고했습니다. 슬링과 계획서 사례는 별도 지적이며 그림은 무부하 점검 상태입니다.',
      ['안전걸쇠','크레인 훅의 해지장치가 열린 채 고정돼 있었습니다.','줄이 느슨해지면 연결구가 훅에서 이탈할 수 있습니다.','사용을 중지하고 임의 고정을 해소한 뒤 정상 복귀와 완전 닫힘을 확인합니다. 결함 장비는 수리·확인 전 사용하지 않습니다.','09.28 · 3~4쪽 · 가공 공사','열린 채 고정','완전 닫힘·복귀',[172,119,172,119]],
      ['슬링벨트','관로 굴착·포설 현장에서 찢어진 슬링벨트를 사용했습니다.','손상이 확대되면 하중이 낙하할 수 있습니다.','손상품은 표시 후 격리합니다. 대체품의 태그·허용하중과 실제 걸이법, 각도·모서리 보호를 다시 확인합니다.','09.10 · 11~12쪽','찢어진 섬유','교체품·태그 대조',[324,166,324,166]],
      ['계획과 현물','작업계획서와 실제 장비·중량물·계획도가 달랐습니다.','계산한 허용하중과 실제 조건이 달라집니다.','품목·중량·장비·반경·체결 방법과 이동 경로를 현물과 맞춥니다. 변경 시 재검토·승인 후 작업자에게 공유합니다.','09.28 · 3~4쪽 · 가공 공사','계획·현물 불일치','변경 검토·일치',[508,40,508,40]]],
    dig:['관로 터파기 · 굴착기 주변','교통신호수와 굴착기 유도자를 구분하고 장비 반경과 굴착 가장자리를 비웁니다.','9월 5일 촬영분은 9월 4~6일 합본에 실렸습니다. 9월 9일 보고의 버킷 안전핀 시정 전후도 함께 재현했습니다.',
      ['장비 유도','중장비별 유도자가 없고 작업반경 통제가 미흡했습니다.','장비가 회전하거나 후진할 때 사람이 부딪힐 수 있습니다.','작업반경을 구획하고 장비별 유도자를 시야가 확보된 안전한 위치에 둡니다. 신호가 끊기면 즉시 정지합니다.','09.04~06 · 6~7쪽','유도·통제 미흡','반경 밖 전담 유도',[87,158,87,158]],
      ['버킷 체결','굴착기 버킷에 안전핀이 설치되지 않았습니다.','작업 중 부착물이 이탈할 수 있습니다.','안전한 정지 상태에서 해당 형식의 잠금장치와 안전핀 체결을 제조사 절차로 확인합니다. 이상이 있으면 사용을 보류합니다.','09.09 · 6~7쪽','안전핀 누락','잠금·핀 체결',[426,124,426,124]],
      ['굴착 가장자리','굴착부 근처에 낙하할 수 있는 물건이 놓여 있었습니다.','공구와 자재가 아래 작업자를 덮칠 수 있습니다.','가장자리를 비우고 공구·토사·자재를 분리 보관합니다. 추락·낙하 방호와 흙막이, 배수를 함께 점검합니다.','09.14 · 5~6쪽','단부에 공구 방치','단부 비움·방호',[467,207,467,207]]],
    pull:['포설 준비 · 드럼 대기와 전력구 출입','대기 드럼의 구름을 막고 전력구 출입 전 보호구와 통로를 확인합니다.','대기 중인 드럼과 구동 전 전력구를 따로 그렸습니다. 포설대에 안착한 후에는 축 고정·제동을 확인하고 풀링 전 전 구간에서 철수합니다.',
      ['드럼 보관','케이블 드럼이 구르지 않도록 하는 조치가 미흡했습니다.','드럼이 굴러 협착되거나 케이블이 손상될 수 있습니다.','안정된 지면에 드럼을 세우고 측판이 앞뒤로 구르지 않도록 적합한 고임·고정장치를 설치합니다. 권선부에 직접 고정하지 않습니다.','09.08 · 4~5쪽','구름 방지 없음','측판부 구름 방지',[143,197,143,197]],
      ['출입 전 보호구','안전모를 쓰지 않은 작업자와 방염복 미착용자가 있었습니다.','낙하물과 전기작업 중 화상 위험이 커집니다.','작업자별 지급과 착용을 확인합니다. 안전모 턱끈과 방염복 상·하의 등 해당 보호구를 갖춘 뒤 출입 절차를 밟습니다.','09.08 · 4~5쪽','보호구 누락','지급·착용 확인',[329,96,329,96]],
      ['전력구 통로','전력구 내부 작업공간의 정리정돈이 미흡했습니다.','비상시 대피와 구조에 지장이 생깁니다.','공구와 자재를 통로 밖에 정리하고 퇴로를 확보합니다. 풀링 전에는 맨홀·전력구 내부 전원 퇴거를 확인합니다.','09.30 · 8·10쪽','이동로 장애물','통로 확보·퇴거',[493,205,493,205]]],
    electric:['지중케이블 작업 · 대상 확인과 방호','대상 케이블을 확정하고 정전·방호와 보호구를 확인하기 전 절단하지 않습니다.','9월 3일 보고의 서로 다른 확인 지점을 모았습니다. 상추적은 대상 식별 절차입니다. 정전 확인과 검전·접지는 별도로 시행합니다.',
      ['대상 판별','지중케이블 절단 시 상추적판별기를 사용하지 않았습니다.','다른 회선을 절단하면 감전과 정전으로 이어질 수 있습니다.','판별 장비를 확보하고 승인된 절차로 도면·회선·양단과 대상을 대조합니다. 대상이 불명확하면 절단을 보류합니다.','09.03 · 4~5쪽','상추적 미실시','대상 교차 확인',[49,145,49,145]],
      ['접속점 방호','공사용 개폐기 엘보 접속점의 절연방호가 누락됐습니다.','접근 중 충전부에 접촉할 위험이 있습니다.','권한 있는 작업자가 전원 상태와 작업 범위를 확인한 뒤 해당 전압·설비용 방호를 적용합니다. 접근한계와 통제를 유지합니다.','09.03 · 4·6쪽','엘보 방호 누락','접속점 방호 확인',[370,169,370,169]],
      ['방염복','맨홀 내 케이블 작업자가 방염복을 착용하지 않았습니다.','아크 발생 시 화상 피해가 커질 수 있습니다.','작업 전 방염복과 작업별 보안면·절연장갑 등 보호구의 등급·손상·착용 상태를 확인합니다. 밀폐공간 출입 절차도 적용합니다.','09.03 · 4~5쪽','방염복 미착용','작업별 보호구',[524,166,524,166]]],
    traffic:['도로 작업 · 사람과 차량 분리','양방향 통제가 필요한 구간에서 양 끝의 신호와 보행자 동선을 함께 확인합니다.','신호수 위치와 통제 거리는 승인된 교통처리계획을 따릅니다. 그림은 서로 다른 현장의 지적을 한 구간에 재구성한 예시입니다.',
      ['신호수 배치','양방향 통제가 필요한 구간에서 한쪽에만 신호수를 배치했습니다.','반대편에서 들어오는 차량과 신호가 충돌할 수 있습니다.','승인 계획에 맞춰 양 끝에 신호수를 배치하고 교신·정지 신호를 시험합니다. 안전한 대기 위치와 대피로를 확보합니다.','09.29 · 5~6쪽 · 가공 공사','한쪽만 배치','양 끝 교신 확인',[434,76,434,76]],
      ['보행자 횡단부','보도에 놓인 바이패스케이블에 보행자 보호덮개가 없었습니다.','보행자가 걸려 넘어지거나 케이블이 손상될 수 있습니다.','우선 보행 동선과 분리합니다. 불가피한 횡단은 승인된 적합한 방호 덮개·경사부와 안내를 설치하고 우회로를 유지합니다.','09.03 · 4·6쪽','케이블 노출','횡단부 방호',[331,213,331,213]],
      ['작업자 통로','작업자 이동 구간에 자재와 공구가 방치됐습니다.','작업자가 장애물을 피해 차량 쪽으로 나갈 수 있습니다.','지정 보관구역으로 옮기고 통로를 비웁니다. 양방향에서 끊김과 단차를 확인한 후 통제를 조정합니다.','09.14 · 3~4쪽','통로 적치','통로 분리·정돈',[133,200,133,200]]]
  };

  // Whole-site composites. References in the second column distinguish inspection findings from illustrative risks.
  const whole={
    pipe:{name:'나선형 파형관 인양',pair:'lift dig',trade:'pipe',ink:'#934913',refs:'Iplex · Vinidex 일반 PE 코일 취급 자료, 제품·지지구 도면 별도 대조',step:'나선형 파형관 한 롤 · 지지구 사용 예시',
      tip:'포장띠에 걸지 않습니다. 한 롤 전체의 지지와 끝단 구속을 확인합니다.',
      note:'제품과 지지구 제조사가 허용한 경우를 가정한 배치입니다. 실제 인양 자세·지지점·연결 방식은 해당 제품의 승인 도면을 확인하세요.',
      bad:'포장띠에 걸기',good:'전용 지지구 체결',risk:'코일을 묶어 둔 포장띠에 훅을 걸었습니다.',harm:'띠가 끊어지면 코일이 떨어지거나 관 끝이 튈 수 있습니다.',
      fix:'한 롤 전체를 받치고 이탈을 막습니다. 승인된 지지구의 지정점에 연결하고 끝단 구속과 균형을 확인합니다. 포장띠와 일부 감긴 관에는 걸지 않습니다.',
      stop:'제품 지침이 불명확하거나 결속 손상·풀림·변형·흔들림이 보이면 중지합니다. 인양 중 결속띠를 자르지 않습니다.',
      photo:'롤 식별표, 실중량·지지구 도면, 끝단 구속, 지정점 체결, 통제 구역과 안착 상태',
      checks:[['파형관 한 롤','관경·길이·롤 외경·폭과 실중량을 대조합니다. 지지구 자중과 달기구를 포함한 총하중을 전 경로의 제원표와 비교합니다.'],['장비와 지반','작업반경, 인출량, 지지 지반과 반력, 굴착 단부 이격 및 전선 간섭을 확인합니다.'],['지지구와 연결','적재 허용값, 지정점과 샤클, 슬링의 장력 및 각도별 허용값을 대조합니다. 포장띠에 걸지 않습니다.'],['반발·선회 통제','끝단을 구속하고 풀릴 방향과 인양 경로를 비웁니다. 신호를 확인한 뒤 시험 인양으로 균형과 이탈 여부를 봅니다.'],['안착과 풀림 방지','안착·전도·구름 방지를 확인하고 인양구를 해체합니다. 결속 해제는 별도 절차로 진행하고 끝단 반발 구역을 통제합니다.']]},
    straight:{name:'PE 직관 인양',pair:'lift dig',trade:'pipe',ink:'#994514',refs:'PPI 관 취급 · 정오표 10~11·14~15·29쪽',step:'PE 직관 한 본 · 지상 받침대로 이동',
      tip:'관 양끝의 선회 범위까지 비우고 지정한 두 지점의 결속과 균형을 확인합니다.',
      note:'제조사가 두 지점 초크 걸이를 허용한 PE 직관 한 본의 예입니다. 묶음관·장관·접합관은 지지 방법을 따로 검토합니다.',
      bad:'관 한쪽만 결속',good:'양쪽 지정점 결속',risk:'한쪽으로 치우친 한 곳에만 벨트를 감았습니다.',harm:'관이 기울고 빠지거나 긴 끝이 크게 돌아갈 수 있습니다.',
      fix:'무게중심 양쪽의 지정 위치에 넓은 벨트를 각각 초크 걸이합니다. 조임부·미끄럼·변형을 살피고 시험 인양으로 수평을 확인합니다.',
      stop:'관이 기울거나 벨트가 밀릴 때, 굴착 단부가 갈라지거나 관 끝의 이동 구역에 사람이 들어오면 즉시 정지합니다.',
      photo:'관 규격과 중량 근거, 두 지지점과 태그, 굴착부 이격, 관 양끝의 경로와 받침·고임 상태',
      checks:[['관과 장비','관종·길이·실중량과 장구 자중, 최대 작업반경·붐 길이·인출량별 제원표를 대조합니다.'],['지지와 통제','지반·단부 이격과 아웃트리거 반력·받침, 지중 시설 및 주변 전선과의 간섭을 검토합니다.'],['두 지점 결속','훅 닫힘과 샤클 핀을 검사합니다. 벨트 손상, 초크 걸이의 허용하중과 각도별 장력을 대조합니다. 포장띠에 걸지 않습니다.'],['신호와 이동','지휘자와 양중 신호수를 정하고 교신을 시험합니다. 시험 인양 후 관 양끝·하부·회전 구역과 굴착부를 비운 채 이동합니다.'],['안착과 해체','받침과 구름 방지를 먼저 준비합니다. 관 밑에 손발을 넣지 않고 안정된 지지를 확인한 뒤 해체합니다.']]},
    drum:{name:'케이블 드럼 인양',pair:'lift pull',trade:'pull',ink:'#1259a3',refs:'Prysmian 드럼 취급 · LS전선 운반·하역 · 12월 Guide 113~114쪽',step:'케이블을 감은 드럼 한 통 · 하차에서 안착까지',
      tip:'드럼은 세운 채로 들고, 축 양끝의 이탈 방지와 줄이 측판에 닿지 않는지 확인합니다.',
      note:'중앙 한 점에 매다는 승인 인양빔과 정격 관통축을 사용하는 예입니다. 실제 드럼과 치구 제조사가 지정한 걸이법·허용하중을 우선합니다.',
      bad:'줄이 측판 압박',good:'빔·축 양단 수직',risk:'축 양끝에서 줄을 훅으로 모아 양쪽 측판을 누릅니다.',harm:'측판과 권선이 손상되거나 인양물이 불안정해질 수 있습니다.',
      fix:'드럼 중심을 관통한 인양축 양끝을 빔 아래 수직 두 줄로 연결합니다. 축 끝 이탈방지와 측판 여유를 확인합니다. 케이블에 직접 걸지 않습니다.',
      stop:'축이 밀리거나 측판이 눌릴 때, 편중·흔들림·지지 불량이 보이면 정지합니다. 매달린 상태에서 풀링하지 않습니다.',
      photo:'드럼 번호와 총중량, 빔·축 정격, 축 양쪽 잠금과 측판 간격, 안착·구름 방지 및 포설대 제동 확인 기록',
      checks:[['드럼 한 통의 하중','케이블과 빈 드럼을 합산하되 표시 총중량과 중복하지 않습니다. 빔·축·달기구 등을 반영해 작업반경별 정격과 대조합니다.'],['차량과 착지부','평탄한 지반·지지력·받침판을 확인합니다. 하차 경로, 고임 장치와 예정 포설대 정격을 확인하고 차량을 고정합니다.'],['빔과 관통축','빔의 중앙 인양점과 훅 걸쇠, 수직 두 줄·샤클과 축의 실제 지간별 허용하중을 확인합니다. 축 양끝 잠금과 측판 간격을 봅니다.'],['시험 인양과 이동','지휘자와 양중 신호수를 지정합니다. 중심과 기울기를 확인하고 드럼 밑·이동 경로·안착부 사이에 사람이 없을 때만 옮깁니다.'],['안착 후 포설 준비','안착·구름 방지 후 인양구를 해체합니다. 포설대의 회전축 고정과 제동, 인양장비 이격 및 구간별 퇴거를 확인한 뒤 지휘자 신호로 구동합니다.']]},
    body:{name:'맨홀 본체 인양',pair:'lift space',trade:'body',ink:'#60409d',refs:'안전점검 Guide 정오표 15쪽 · 제작도와 앵커 제조사 지침',step:'조립식 맨홀 · 지정 인양점 네 곳',
      tip:'본체의 지정 인양점과 연결구를 대조하고, 부재가 지나는 경로와 굴착부를 비웁니다.',
      note:'4점형 부재를 예로 들었습니다. 인양점 수와 위치는 제작도를 따르며 네 줄이 같은 하중을 받는다고 가정하지 않습니다.',
      bad:'지정점 누락',good:'지정 4점 연결',risk:'4점형 부재의 한 곳을 연결하지 않았습니다.',harm:'부재가 기울어지거나 일부 앵커에 하중이 집중될 수 있습니다.',
      fix:'제작도와 대조해 네 곳 모두 호환되는 연결구를 잠급니다. 실제 하중 분담과 앵커의 허용 방향·강도를 검토합니다. 관통공이나 철근에 임의로 걸지 않습니다.',
      stop:'지정점 누락·잠금 불량·부재 균열·지반 변형 또는 하부 접근이 있으면 정지합니다. 인양 중 맨홀 내부로 들어가지 않습니다.',
      photo:'부재 식별과 인양점 도면, 각 연결구 잠금, 지지 지반·안착면 및 개구부 방호',
      checks:[['부재와 장비','부재별 자중·무게중심, 인양 시 콘크리트 강도와 도면을 확인하고 장구 포함 하중을 장비 제원표와 대조합니다.'],['지반과 설치부','인출량·받침판·반력과 굴착단 이격을 검토하고 흙막이, 기초면과 간섭물을 확인합니다.'],['지정점과 체결','훅과 집합링, 줄의 각도·꼬임, 네 곳의 앵커와 클러치 호환·잠금 및 최대 줄 장력 검토서를 대조합니다.'],['하부와 협착부','시험 인양으로 균형을 확인합니다. 신호수는 안전 위치에서 지휘 신호를 전달하고 부재와 굴착벽 사이, 내부와 하부를 비웁니다.'],['고정과 방호','설계 위치에 안착·고정 후 해체합니다. 개구부를 방호하고 내부 작업은 별도 허가·측정·환기·감시·구조 준비 후 진행합니다.']]}
  };
  const drawingLabels={pipe:whole.pipe.name,straight:whole.straight.name,drum:whole.drum.name,body:whole.body.name,lid:'맨홀 뚜껑 개방',empty:'밀폐공간 + 포설'};
  for(const [key,d] of Object.entries(whole)){
    const pin2=key==='drum'?[447,102,451,70]:key==='pipe'?[423,99,438,99]:[446,82,446,82];
    scenes[key]=[d.name,d.step,d.ink,d.refs,d.stop+' 신호가 끊기면 즉시 정지하고 안전하게 지지한 뒤 재검토합니다.',d.photo,'SUB-013',
      ...d.checks.map(([a,b],i)=>[...[[55,50],[98,220],[277,68],[518,179],[317,213]][i],a,b])];
    debrief[key]=[d.name+' · 현장 전경',d.tip,d.note,
      ['장비 지지','받침판이 미흡하고 바퀴에 고임목이 없습니다.','지반이 내려앉거나 차체가 움직이면 인양물이 크게 흔들립니다.','주차제동과 전 바퀴 앞뒤 고임을 확인한 뒤 지지장치를 전개합니다. 지반·반력·단부 이격과 받침판 전면 접지, 장비 수평을 확인합니다.','09.09 · 4~5쪽 · 가공 공사','받침·고임 미흡','지반·받침 확인',[173,202,173,202]],
      ['인양물 체결',d.risk,d.harm,d.fix,'품목별 위험 예시',d.bad,d.good,pin2],
      ['인원과 동선','신호 위치와 통제선이 불분명하고 사람이 인양물 가까이에 있습니다.','하물이 돌거나 떨어지면 부딪히거나 받침 사이에 끼일 수 있습니다.','하부·선회 경로와 안착부를 통제합니다. 양중 신호수는 운전자와 교신할 수 있는 위험구역 밖에 서고, 신호가 끊기면 정지합니다.','09.04~06 · 6~7쪽 응용','위험구역 접근','통제선 밖 신호',[454,205,531,105]]];
  }
  scenes.lid=['맨홀 뚜껑 개방','전용구와 개구부 방호','#15675b','작업 준비사항 EQP-020 · DAY-022 · 덮개·개방기 제조사 설명서','고착·불완전 체결·방호 해제 또는 하부 인원 미확인 시 개방을 중지합니다.','덮개 형식·잠금 상태, 개방기, 구획과 거치, 복구 확인','EQP-020',
    [53,66,'동선 분리','차량과 보행자를 우회시키고 개방 전에 개구부 방호와 통제 구역을 확보합니다.'],
    [212,43,'전용 개방기','뚜껑의 형식·중량과 개방기 용량·손상을 확인합니다. 개방용 키에 크레인을 임의로 연결하지 않습니다.'],
    [320,172,'키홈과 잠금','제조사 절차로 홈을 청소하고 모든 지정부를 잠급니다. 걸림이 불완전하면 중지합니다.'],
    [431,239,'거치 구역','끼임 위치와 덮개 이동 경로를 비우고 안착 후 움직이지 않게 고정합니다. 내부 진입은 별도 절차를 거칩니다.'],
    [492,67,'복구 확인','내부 인원과 공구 철수 후 덮개를 닫고 안착·맞물림·단차·잠금을 확인합니다. 통행 안전 확인 후 통제를 해제합니다.']];
  debrief.lid=['맨홀 뚜껑 개방 · 지상 작업','개방 전 통제부터 덮개 거치와 복구까지 확인합니다.','키홈형 덮개를 예로 들었습니다. 제품에 맞는 전용구와 절차를 확인하세요. 개방만으로 내부 출입이 허용되지 않습니다.',
    ['개구부 방호',...debrief.space[3].slice(1,7),[133,151,133,151]],
    ['개방 도구','뚜껑을 옮기려고 임의 지렛대를 사용합니다.','미끄러지거나 덮개가 떨어져 손발이 끼일 수 있습니다.','제품에 맞는 전용 개방기를 사용합니다. 지정 키의 걸림·잠금을 모두 확인하고 고착 시 강제로 당기지 않습니다.','EQP-020 응용','임의 지렛대','전용 개방기',[411,150,297,122]],
    ['거치와 통행','뚜껑을 보행 동선에 놓았습니다.','보행자가 걸리거나 뚜껑이 움직일 수 있습니다.','개방 전 거치 장소를 확보하고 작업 구획 안에 안정되게 고정합니다. 복구 후 맞물림과 잠금도 확인합니다.','DAY-022 응용','보행로에 거치','분리·고정 거치',[458,196,415,190]]];
  scenes.empty=['밀폐공간 + 포설','내부 준비 → 전원 퇴거 → 풀링',...scenes.pull.slice(2,7),...scenes.pull.slice(7)];
  debrief.empty=['맨홀·전력구와 케이블 포설','구동 전 모든 개소에서 내부 인원과 공구의 철수를 확인합니다.','포설 재해예방 자료와 현장 지적을 조합한 정지·구동 판단 예시입니다. 인양 중에는 풀링을 시작하지 않습니다.',
    ['드럼 지지','드럼 지지·축 고정과 제동을 확인하지 않았습니다.','드럼이 밀리거나 예상치 않게 회전할 수 있습니다.','허용하중에 맞는 포설대와 회전축을 사용하고 양쪽 잠금·제동을 확인합니다. 인양구 해체와 장비 이격도 확인합니다.','09.08 · 4~5쪽 응용','지지·제동 미확인','축 고정·제동',[43,141,43,141]],
    ['맨홀 내부','작업자가 남아 있는데 구동하려 합니다.','케이블·활차에 몸이 끼이거나 감길 수 있습니다.','진입 준비와 구동을 시간으로 구분합니다. 각 감시인이 입·퇴장 대조와 내부 무인 확인을 마칠 때까지 구동을 막습니다.','DAY-011·012 응용','내부 인원 잔류','전원 퇴거 확인',[283,191,283,191]],
    ['작업지휘','개소별 무전 회신 없이 윈치를 조작하려 합니다.','이상 상황에서 구동을 즉시 멈추기 어렵습니다.','드럼 측부터 윈치 측까지 교신을 시험합니다. 전 구간 확인 후 지휘자 신호로만 구동하고 정지 요청이나 교신 두절 시 즉시 정지합니다.','DAY-015 응용','회신 누락','전 구간 회신',[485,83,485,83]]];
  // Layered SVG twins. Inspection notes are separate from the illustrative geometry.
  // A bound roll with ribbed windings. The orange transit bands are independent of the blue carrier.
  function spiralPipe(withFrame=true){
    const rib=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#102637" stroke-width="11"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#4e6474" stroke-width="8" stroke-dasharray="1.8 2.3"/>';
    const wraps=[-12,0,12].map(x=>rib(x,-1,35)).join('')+rib(12,-1,25);
    const bands=[0,90,180,270].map(a=>'<g transform="rotate('+a+' 12 -1)"><path d="M8 -43h8v23H8z" fill="#ff9137" stroke="#643515" stroke-width="1.2"/><path d="M10 -42v20" stroke="#ffd39b" stroke-width="1.8"/></g>').join('');
    return wraps+bands+'<path d="M-48 -4h21v6h-21z" fill="#ff9137" stroke="#623a20"/><path d="M-12 -37h16M-12 35h17" stroke="#fc9b42" stroke-width="3"/>'+
      (withFrame?'<g stroke="#153452" stroke-width="1.8" stroke-linejoin="round"><path d="M-61 45v-81h7v72h108v-72h7v81Z" fill="#3785c7"/><path d="M-53 35v-14l18 14m88 0v-14L35 35" fill="#92c4e8"/><path d="M-57 14H57M-57 -17H57" stroke="#205787" stroke-width="4"/><path d="M-57 14H57M-57 -17H57" stroke="#70c3ed" stroke-width="1.6"/><circle cx="-57" cy="-36" r="4" fill="#ffcc5e"/><circle cx="57" cy="-36" r="4" fill="#ffcc5e"/></g>':'');
  }
  function twin(k,ok,print=false,live=null){
    const data=debrief[k],points=data.slice(3),id=live?'planSite'+k:'cmp'+k+(ok?'y':'n')+(print?'p':'');
    const ink='#1c3449',dark='#102a3d',steel='#728aa0',light='#d7e4ed',wh='#fff',red='#c23225',blue='#236db1',cyan='#55bad7',amber='#ffbe31',orange='#f27229',teal='#08695c',tone=ok?teal:red;
    const paint=name=>'url(#'+id+name+')';
    const colors={metal:['#dbe8f1','#95acc2','#688297'],cab:['#f9fcff','#d8e8f4','#acc2d5'],rubber:['#425364','#283747','#112031'],glass:['#b1e2ec','#5087a3','#295972'],gold:['#ffe483','#ffb62a','#d4790b'],coat:['#479dd2','#1963ac','#124280'],road:['#e8eff5','#dce5ed','#c4d2df'],dirt:['#edce9e','#d9b281','#b28964'],wood:['#f9db9c','#d8a85d','#ad733e']};
    let defs=Object.entries(colors).map(([name,cs])=>'<linearGradient id="'+id+name+'" x1="0" y1="0" x2="0.16" y2="1">'+cs.map((cc,i)=>'<stop offset="'+(i/2)+'" stop-color="'+cc+'"/>').join('')+'</linearGradient>').join('');
    const r=(x,y,w,h,f,rad=3,s=ink,sw=1.7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+rad+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
    const p=(path,f='none',s=ink,w=2,d='')=>'<path d="'+path+'" stroke="'+s+'" fill="'+f+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+d+'"/>';
    const l=(path,s=ink,w=2,d='')=>p(path,'none',s,w,d);
    const e=(x,y,a,b,f,s='none',w=1.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
    const c=(x,y,a,f,s=ink,w=1.8)=>e(x,y,a,a,f,s,w);
    const g=(x,y,body,scale=1,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+body+'</g>';
    const txt=(x,y,str,size=12,f=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+f+'" text-anchor="middle" font-size="'+size+'" font-weight="800">'+str+'</text>';
    const plate=(x,y,w,str,bg=ink)=>g(x,y,r(-w/2,-10,w,21,bg,4,wh,1)+txt(0,5,str,12,wh));
    const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const shadow=(x,y,w,h=6)=>e(x,y,w,h,'#193c5528');
    const cone=(x,y,s=1)=>g(x,y,shadow(2,1,17,4)+r(-14,-4,28,6,ink,2)+p('M-10 -4L-2 -33H2L10 -4Z',orange,ink,1.3)+p('M-7 -13L-5 -19H5L7 -13Z',wh,'none')+l('M-2 -30L-7 -8','#ffb583',1.6),s);
    const stripe=(x,y,w,h=9)=>g(x,y,r(0,0,w,h,amber,1,ink,1.2)+rep(Math.floor((w-3)/15),i=>p('M'+(i*15+2)+' '+h+'l5 -'+h+'h7l-5 '+h+'Z',ink,'none')));
    const fence=(x,y,w,h=53)=>g(x,y,r(0,-h,w,h,'#fff9ea38',1,ink,2)+rep(Math.floor(w/15),i=>l('M'+(8+i*15)+' -'+(h-4)+'v'+(h-8),steel,1.5))+stripe(0,-h,w)+stripe(0,-10,w)+[0,w].map(a=>r(a-2,-h-6,4,h+8,amber,1)+r(a-8,0,16,4,ink,1)).join(''));
    const lightBlue=paint('cab'),gold=paint('gold'),metal=paint('metal'),rubber=paint('rubber');
    const hat=g(0,-87,p('M-13 0Q-13 -15 0 -15Q13 -15 13 0Z',gold)+l('M-16 0H16',ink,4)+l('M-15 -1h30',amber,2)+l('M-4 -11v8M4 -11v8','#f4a41d',1.5));
    function person(x,y,s=1,mode='signal'){
      const miss=mode==='missing'||mode==='casual',full=mode==='gear',signal=mode==='signal'||mode==='guide';
      const cloth=miss?'#9c9d9e':paint('coat');
      let v=shadow(0,0,27,5)+p('M-14 -42h28l4 35H6L0 -31 -5 -7H-17Z',cloth)+l('M-11 -6l-7 1m30 -1h7',dark,8)+
        p('M-13 -70L-25 -54l4 18 8 -2 -2 -14 6 -7M12 -70l10 14 5 -14 7 3 -9 24 -15 -10',cloth)+
        c(-19,-34,4,amber)+c(31,-71,4,amber)+r(-15,-71,31,34,cloth,6)+
        (signal?p('M-14 -69l8 -2 7 17 6 -17 8 3 1 29H-15Z','#ff812b')+l('M-9 -70l6 18m12 -17L3 -52M-13 -46H14','#f4ffab',5):l('M-13 -50H13M0 -68v30','#c6d6df',2))+
        c(0,-83,12,'#e2ac77')+p('M-10 -86v7l6 6h7l7 -6v-7','none',ink,1.8)+
        (mode==='missing'?p('M-11 -84q-2 -16 15 -11q9 1 7 10l-8 -3 -6 5Z',ink):hat)+
        (full?r(-13,-85,26,18,'#82cae3',5)+l('M-7 -82l7 11M0 -82l6 8',wh,1.6)+l('M-12 -29h8m10 0h8','#cfdfeb',3):'')+
        (mode==='signal'?l('M32 -75l6 -21',red,7)+l('M34 -81l4 -15','#ff9b5b',3):r(24,-86,13,18,ink)+r(26,-84,9,6,'#9eddc9',1)+l('M25 -87v-8',ink,3));
      return g(x,y,v,s);
    }
    const toolbox=(x,y,s=1)=>g(x,y,shadow(0,9,32)+r(-24,-14,48,23,orange)+r(-26,-15,52,9,'#e16324')+l('M-9 -15v-5h18v5',ink,4)+r(-17,-8,6,7,metal,1)+r(11,-8,6,7,metal,1),s);
    const tool=(x,y,s=1)=>g(x,y,l('M-19 0h36',ink,7)+l('M-19 0h36',steel,4)+r(10,-8,13,17,metal,2)+l('M-17 0h15',amber,7),s,-21);
    const hill=()=>p('M0 60L44 33l30 17 48 -21 64 28 81 -16 43 17 43 -25 49 18 46 -36 112 47v25H0Z','#d2e3ec','none')+rep(11,i=>g(4+i*52,65,r(0,-19-i%3*7,38,33+i%3*7,'#ccdbe5',1,'#bccfdb',.9)+rep(4,j=>r(4+j*8,-14-i%3*7,5,7,'#ebf3f8',0,'none'))))+l('M0 77H560','#b6cad8',3)+p('M0 80H560V268H0Z',paint('road'),'none')+l('M0 227H560M1 114H559','#f7fafc',3,'29 18');
    let art=hill();
    if(k==='space'){
      art+=l('M0 98L137 81H550',wh,6)+l('M0 107L137 90H560','#acbfcf',2)+
        fence(141,124,182,45)+shadow(240,183,134,48)+
        e(238,165,102,43,'#748395',ink,3)+e(238,161,95,39,'#c5d2d5',ink,2)+e(238,161,85,33,'#112c40',ink,2)+
        p('M159 173q82 -49 158 0l-6 5q-68 -38 -146 0Z','#3b5161','none')+
        e(77,201,51,20,steel,ink,2)+e(77,197,50,19,metal,ink,2)+e(77,197,36,14,'none',ink)+
        rep(5,i=>l('M'+(57+i*10)+' 187v20',steel,2))+
        g(0,0,r(20,104,70,47,gold,7)+c(49,127,20,light)+rep(6,i=>l('M49 127l'+(17*Math.cos(i*Math.PI/3))+' '+(17*Math.sin(i*Math.PI/3)),steel,6))+c(49,127,5,ink)+
        l('M91 126C141 126 186 132 198 174',ink,23)+l('M91 126C141 126 186 132 198 174',cyan,19)+l('M91 126C141 126 186 132 198 174','#2471aa',18,'2 5'))+
        g(265,164,l('M-13 -66v93M13 -66v93',ink,6)+l('M-13 -66v93M13 -66v93',metal,3)+rep(7,i=>l('M-12 '+(i*13-60)+'h25','#acbccc',4))+(ok?r(-21,-10,17,12,gold,2)+r(5,-10,17,12,gold,2)+l('M-22 -3l-9 -11M23 -3l11 -12',ink,3):''),1,ok?6:26)+
        (ok?l('M139 202L219 26L322 203M219 26L241 118',dark,9)+l('M139 202L219 26L322 203M219 26L241 118',amber,5)+
        r(206,18,25,15,gold)+c(220,38,6,steel)+l('M220 42V168',dark,3)+r(156,108,28,30,metal)+c(170,122,9,rubber)+l('M170 122h-24v12',ink,4)+
        fence(115,220,129,47)+fence(282,220,67,47)+r(243,173,39,49,light,3,ink,2)+stripe(243,175,39,7)+stripe(243,211,39,7)+c(274,196,3,ink)+p('M323 123L350 172V220L323 172Z','#fff9ea38',ink,3)+l('M323 125l27 48M323 164l27 48',amber,6)+p('M141 124l-26 49v47l26 -50Z','#f9dea33b',ink,3)+l('M141 124l-26 49M141 165l-26 49',amber,5):cone(124,214)+cone(341,203))+
        person(404,169,.97,'watch')+r(441,49,86,90,lightBlue,5)+r(447,55,74,77,wh)+r(467,48,31,11,metal)+txt(484,77,'측정 기록',12)+
        rep(3,i=>g(452,88+i*16,r(0,-5,9,9,wh,1,steel,1)+l('M15 0H63',steel,1.3)+(ok?l('M1 -2l4 4 7 -9',teal,2.5)+l('M17 -3h33',blue,2.5):'')))+
        (ok?r(432,172,82,51,'#176798',7)+l('M458 172v-6h30v6',ink,5)+r(442,182,16,34,metal,7)+r(451,177,5,5,amber)+l('M457 183q18 -16 27 5',ink,3)+p('M475 191q13 -13 22 0l-2 16 -16 2Z','#b4dbe6')+c(484,204,5,rubber):r(433,178,81,43,'#fbe5e2',5,red,1)+txt(474,205,'미비치',14,red))+
        cone(22,216,.84)+cone(535,224,.93);
    }
    if(k==='truck'){
      const wheel=x=>g(x,171,c(0,0,32,rubber)+c(0,0,24,'#404c56')+c(0,0,18,metal)+c(0,0,8,ink)+rep(8,i=>c(13*Math.sin(i*Math.PI/4),13*Math.cos(i*Math.PI/4),2,light,ink,.65))+
        (ok?p('M-51 32h31v-15h-7ZM51 32H20v-15h7Z',gold)+l('M-48 31h27M22 31h27',ink,2):''));
      art+=p('M0 183L560 163V268H0Z',paint('dirt'),'none')+rep(31,i=>e(i*19,192+i%5*9,5,1.3,'#bca07c'))+
        shadow(248,204,211,13)+r(91,122,352,38,blue)+r(74,145,364,20,rubber)+r(206,98,238,37,lightBlue)+stripe(205,132,233)+
        p('M58 157v-48L90 63h105v93Z',lightBlue)+p('M70 111l26 -40h78v40Z',paint('glass'))+l('M112 72v37M174 111v32h-45',ink,2)+
        r(146,118,19,5,rubber)+r(54,149,30,13,metal)+r(62,126,23,11,gold)+r(102,54,51,9,amber)+r(205,62,54,58,metal)+
        l('M231 77H416',ink,25)+l('M231 77H416',gold,20)+c(231,77,14,steel)+l('M239 98l64 -19',ink,7)+l('M239 98l64 -19',metal,4)+
        [122,316].map(wheel).join('')+
        r(374,130,91,21,metal)+r(397,128,56,9,ink)+r(426,106,27,59,gold)+stripe(426,118,27,13)+stripe(426,143,27,13)+
        r(431,166,17,29,metal)+r(416,191,46,11,rubber)+
        (ok?r(394,201,91,12,'#ba8042',2)+r(397,201,84,4,'#ffd69c',1)+l('M401 216h77',teal,3):p('M405 201q35 14 68 -1l-8 11 -50 1Z','#825b3f','#a5764b',2)+l('M405 209l-14 4 -5 6m87 -9 16 5',ink,1.8))+
        plate(339,39,ok?109:97,ok?'다음 · 전개':'전개 중',tone)+plate(146,39,112,ok?'먼저 · 고정':'설치 중',tone)+
        (ok?l('M215 37h66m-9 -6 9 6 -9 6',tone,3):l('M237 30l15 15m-15 0 15 -15',red,5))+person(505,179,.94,'guide')+cone(43,219)+cone(523,224);
    }

    if(k==='lift'){
      art=r(0,0,560,270,'#eef3f8',0,'none')+rep(24,i=>l('M'+(i*25)+' 0V240','#dce7f1',.8))+rep(10,i=>l('M0 '+i*25+'h560','#dce7f1',.8))+
        l('M199 17V226M393 17V226','#a0b9cb',1.4,'5 5')+
        g(90,21,l('M-18 -25v32M18 -25V7',ink,7)+r(-45,0,90,47,gold,11)+stripe(-39,12,78,16)+
        c(-30,37,4,metal)+c(30,37,4,metal)+r(-17,46,34,18,rubber)+
        p('M-9 63Q-6 81 -27 89C-73 109 -60 175 -9 179Q44 184 53 121L56 97L43 107Q27 146 4 148C-17 151 -33 126 -12 112Q18 95 10 64Z',gold,ink,3)+
        l('M-42 120q-8 43 30 49','#fff0a2',4)+
        (ok?p('M8 78l45 23 -5 9L4 90Z',metal,ink,2.4):p('M6 78l11 2 -17 46 -9 -5Z',metal)+l('M-9 104l17 5m-20 1 17 5',red,5))+
        c(7,83,6,metal)+c(7,83,2,ink)+
        (ok?l('M44 91l6 6 12 -14',teal,4):l('M28 77l12 13m-12 0 13 -13',red,4)))+
        g(286,21,
          p('M-28 86C-63 -3 46 -6 29 73L18 110H-21ZM-11 73C-24 26 20 22 10 68L3 85H-7Z','#f2b331',ink,2.6)+
          r(-27,86,54,121,'#f6b84a',4)+
          rep(8,i=>l('M'+(-21+i*6)+' 88v114','#bf8037',1.4,'3 3'))+
          p('M-22 93l43 73M22 93l-43 73M-22 93h44v73h-44Z','none','#693e26',2,'4 3')+
          (ok?r(11,94,52,43,wh,2,blue)+r(12,95,50,14,blue,1,blue)+txt(37,106,'WLL',11,wh)+l('M18 117H56M18 123H55M18 129H40',steel,2):p('M28 112L-3 124l11 5 -11 12 32 -8Z','#f0f5fa','#aa241d',2)+rep(5,i=>l('M'+(7+i*4)+' '+(118-i)+'l-5 9','#793e16',2))))+
        g(408,41,r(0,0,134,163,metal,7)+r(6,7,122,150,wh)+r(38,-3,54,16,steel)+txt(67,35,'인양 계획',15)+
        ['품목 · 중량','반경 · 장비','체결 · 동선'].map((v,i)=>g(14,56+i*26,r(0,-9,13,13,wh,2,steel,1)+txt(62,3,v,12)+(ok?l('M2 -3l4 5 10 -13',teal,3):l('M1 -8l10 10m-10 0 10 -10',red,2.7)))).join('')+
        l('M17 128h93m-93 8h41',steel,2))+
        plate(96,216,113,'훅 입구 확대')+plate(293,215,117,'벨트 가장자리')+plate(475,215,107,'현물 대조');
    }
    if(k==='dig'){
      art+=p('M0 149h560v110H0Z',paint('dirt'),'none')+p('M220 213l118 -22 222 1v73H217Z','#815f48')+
        p('M223 212l110 -16v67H224Z',metal)+rep(5,i=>l('M'+(242+i*18)+' '+(211-i*2.6)+'v57',ink,3))+
        p('M335 196h225v80H335Z','#6b523d')+rep(9,i=>l('M'+(340+i*26)+' 197v66','#957557',5))+
        g(102,13,r(16,107,181,43,rubber,21)+r(26,113,160,30,steel,15)+rep(6,i=>c(44+25*i,128,10,metal))+
        r(8,63,135,47,gold,11)+r(77,24,53,64,metal,5)+r(83,31,40,47,paint('glass'))+r(19,74,48,23,rubber)+rep(6,i=>l('M'+(25+7*i)+' 78v14',steel,2))+
        l('M130 77L200 8L277 100',ink,22)+l('M130 77L200 8L277 100',gold,17)+c(200,8,8,metal)+c(131,77,6,metal)+
        l('M159 83L205 28l48 71',ink,7)+l('M159 83L205 28l48 71',metal,4)+r(262,92,38,16,steel,4)+
        p('M265 104l-17 26 8 15 62 -2 -9 -7 -17 -32Z',metal)+c(278,101,6,rubber)+
        (ok?l('M273 101h19',amber,5)+c(291,101,3,wh):''),.92)+
        g(483,69,c(0,0,53,wh,ink,2)+r(-39,-21,78,44,metal,9)+r(-16,-32,32,65,steel,6)+c(0,0,14,rubber)+
        (ok?r(-30,-5,60,11,gold)+l('M25 -11v24',ink,3)+c(25,-12,5,amber):c(0,0,7,'#111c27'))+txt(0,47,'핀 확대',11))+
        l('M369 106L432 81',ink,1.5,'4 3')+
        (ok?person(51,163,.92,'guide')+cone(95,167)+cone(306,171,.85)+fence(328,201,197,33)+toolbox(50,215,.7):
        r(26,84,65,74,'#ffeddf',9,red,2)+txt(59,118,'유도자',13,red)+txt(59,137,'미배치',13,red)+tool(443,184,1.1)+toolbox(508,173,.82))+
        l('M103 156Q113 5 270 5Q360 0 418 126',tone,2,'6 5')+plate(219,214,98,'굴착 단부');
    }
    if(k==='pull'){
      art=r(0,0,560,264,'#e6edf2',0,'none')+r(0,109,269,139,'#c9c9bd',0,'none')+rep(24,i=>shadow((i*67)%255,119+(i*29)%110,6,1.5))+
        r(269,0,291,237,'#435568',0,'none')+p('M270 232L361 98H477L560 232Z','#939faa','none')+
        rep(4,i=>g(0,0,p('M269 '+(54+i*34)+'L362 '+(74+i*9)+'H475L560 '+(54+i*34),'none',dark,11)+p('M269 '+(53+i*34)+'L362 '+(73+i*9)+'H475L560 '+(53+i*34),'none',steel,3)))+
        rep(4,i=>r(385+i*6,10+i*16,64-i*12,6,wh,3,'none'))+
        g(109,122,shadow(15,68,104,10)+e(58,0,49,71,paint('wood'),ink,2)+r(1,-53,63,106,ink)+rep(11,i=>l('M'+(2+i*6)+' -52q-14 53 0 104','#596a7b',4))+
        e(0,0,54,71,paint('wood'),ink,2)+e(-5,0,49,67,'#dfba77',ink,2)+rep(7,i=>l('M'+(-41+i*12)+' -42v86','#bd8e51',1.6))+
        e(-4,0,22,26,metal,ink,2)+e(-4,0,12,15,rubber,ink,2)+rep(6,i=>c(-4+17*Math.cos(i*Math.PI/3),21*Math.sin(i*Math.PI/3),2,light,ink,1))+
        (ok?p('M-79 70h45V48l-9 -8ZM78 70H34V48l8 -8ZM130 70h-39V49l9 -9Z',gold):l('M-60 84h-31m8 -5l-8 5 8 5M58 84h43m-8 -5l8 5 -8 5',red,3)))+
        person(372,196,1.04,ok?'gear':'missing')+
        (ok?l('M410 225l23 -85m-14 12 14 -12 10 20',wh,5)+r(491,119,56,6,lightBlue)+toolbox(517,112,.67):toolbox(443,183)+tool(394,215)+l('M521 148Q429 168 453 213T384 198Q383 169 444 225',ink,4))+
        plate(129,24,115,'대기 드럼')+plate(424,23,145,'전력구 · 구동 전');
    }

    if(k==='electric'){
      art=r(0,0,560,260,'#edf3f7',0,'none')+
        r(10,24,186,201,lightBlue,8)+r(203,24,201,201,metal,8)+r(414,24,135,201,lightBlue,8)+
        plate(102,42,133,'절단 전 식별')+plate(304,42,135,'개폐기 접속부')+plate(481,42,94,'전기작업')+
        rep(3,i=>g(0,i*27,l('M23 77H181',ink,20)+l('M23 73H181','#68798b',4)+r(35,67,9,20,[orange,wh,blue][i],1)))+
        (ok?g(127,158,r(-61,-4,63,55,ink,7)+r(-53,3,47,23,'#b5e5df')+txt(-29,19,'대조',12,teal)+c(-32,37,6,amber)+l('M1 26q42 26 35 -13',ink,4)+r(26,-5,19,25,metal,5)+c(36,-7,13,amber)+c(36,-7,7,lightBlue)+c(36,-7,4,ink)):
        r(42,162,122,47,'#fff3ee',6,red)+txt(103,191,'판별기 미보유',14,red))+
        r(216,61,176,149,rubber,8)+rep(3,i=>g(248+i*56,108,l('M0 9v80',dark,16)+l('M-3 12v76',steel,3)+c(0,0,21,steel,ink,3)+r(-9,-6,18,38,ink)+c(0,-1,13,ink,light,1)+
        (ok?r(-20,-21,40,50,'#e4833d',9)+r(-15,21,30,12,gold,4)+l('M-13 -12v30','#ffc471',4):c(0,-1,7,steel))))+
        (ok?txt(304,191,'방호 상태 확인',12,wh):txt(304,191,'미방호',12,'#ffac95'))+
        person(476,203,1.32,ok?'gear':'casual');
    }
    if(k==='traffic'){
      art=r(0,0,560,244,'#c4d2dd',0,'none')+r(0,16,560,151,'#647689',0,'none')+
        l('M1 29H559M1 158H559',wh,3)+l('M0 88H560',wh,3,'22 19')+
        r(0,170,560,68,'#d9e8e9',0,'none')+
        p('M154 152L208 91H386L440 152Z','#cba779')+fence(206,151,185,36)+
        rep(6,i=>cone(200+i*40,100,.64))+cone(159,155,.77)+cone(430,156,.77)+cone(180,128,.67)+cone(413,128,.67)+
        l('M10 67H534m-14 -7 14 7 -14 7M534 44H17l14 -6m-14 6 14 7',wh,3)+
        person(79,145,.92)+plate(82,26,93,'시점')+plate(482,26,93,'종점')+
        (ok?person(482,145,.92)+l('M123 27Q278 4 430 27',cyan,2,'5 5'):r(455,70,64,65,'#ffede2',7,red)+txt(487,99,'신호수',13,red)+txt(487,117,'없음',13,red))+
        l('M283 154v83M293 154v83',ink,7)+
        (ok?r(263,166,50,70,rubber,4)+stripe(266,175,44,13)+stripe(266,211,44,13)+
        l('M22 198H241m-9 -7 9 7 -9 7M323 198H534m-9 -7 9 7 -9 7',teal,4):
        toolbox(170,204)+tool(108,183)+l('M41 209H89m-8 -7 8 7 -8 7',red,4))+
        txt(425,223,'보행 통로',13,ink);
    }
    if(Object.hasOwn(whole,k)){
      // Side elevation. The landing controls and spotter stay outside the suspended load.
      const tyre=x=>g(x,164,c(0,0,19,rubber)+c(0,0,11,metal)+c(0,0,5,steel)+rep(6,i=>c(8*Math.cos(i*Math.PI/3),8*Math.sin(i*Math.PI/3),1,wh,'none'))+
        (ok?p('M-25 19h14V9ZM25 19H11V9Z',gold,ink,1.4):''));
      const jack=x=>g(x,143,r(-7,0,14,33,metal,2)+r(-10,-5,20,23,gold)+stripe(-10,-5,20,10)+r(-15,32,30,6,rubber,2)+
        (ok?r(-22,38,44,6,paint('wood'),1)+l('M-21 46h42',teal,2):l('M-24 39l9 3 -4 4 -7 1M24 38l-8 3 5 5',red,1.5)));
      const line=(d,b=steel,w=5)=>l(d,ink,w+2)+l(d,b,w);
      const eye=(x,y)=>c(x,y,4.5,gold,ink,1.6)+c(x,y,1.5,ink,'none');
      const carrier=
        // Carrier, operator cab, counterweight and articulated boom.
        r(20,133,190,28,rubber,4)+r(19,139,187,10,metal,1)+stripe(82,140,119,9)+
        p('M14 151V114L32 87H79V151Z',lightBlue)+p('M21 116L36 93H69V116Z',paint('glass'))+
        r(24,82,42,5,gold)+r(14,137,20,8,gold)+r(59,123,11,3,ink)+l('M75 95v45',steel,1.3)+
        r(85,114,108,20,gold)+r(103,96,46,26,rubber)+
        r(81,88,36,33,gold,4)+rep(4,j=>l('M87 '+(95+5*j)+'h18',ink,2))+
        p('M147 124V89H182L197 117V124Z',gold)+p('M154 94H179L190 117H154Z',paint('glass'))+
        c(168,103,4,'#edb27d')+l('M164 100h9',amber,3)+l('M167 111v4m1 -4 9 3',ink,5)+
        tyre(48)+tyre(134)+tyre(176)+jack(91)+jack(219);
      if(live){
        const {d,mass,op,ref,designGross,kind,theta,validAngle,sp,leg,topLeg,pathFacts}=live;
        const over=pathFacts.over||op&&ref&&op>ref;
        const ratio=op?op/(op+9):.5;
        const x=295+ratio*107;
        const boom=inputNum(d.boom);
        const y=boom?9+20/(1+boom/10):21;
        const measure=(value,unit)=>Number.isFinite(value)?fmt(value)+' '+unit:'미입력';
        const inkTag=kind==='bad'?red:kind==='ok'?teal:'#86510b';
        const dr=k==='drum',body=k==='body',roll=k==='pipe';
        const angled=!dr||sp;
        const rigOk=dr?['spread','beam'].includes(d.mode)&&['shaft','lug'].includes(d.point):body||d.hitch==='straight'||!roll&&d.hitch==='choke';
        const ready=rigOk&&(!angled||validAngle);
        const geometry=ready?ink:steel;
        const tensionColor=!ready?'#71889b':kind==='bad'?red:blue;
        // This is a schematic elevation. The hook tracks the radius, not the capacity chart.
        const target=h=>'M125 116L'+(125+(x-125)*h)+' '+(116+(y-116)*h);
        const rope=(d)=>ready?line(d,tensionColor,3.1):l(d,steel,3.4,'4 4');
        const topY=53;
        const tangent=validAngle&&angled?Math.tan(theta*Math.PI/180):1;
        const half=Math.min(body?46:dr?55:roll?51:56,(dr?62:body?80:roll?69:93)/tangent);
        const height=body?(validAngle?11+69*theta/90:57):half*tangent;
        const rise=angled?height:0;
        const mount=topY+rise;
        const linePath='M'+(-half)+' '+mount+'L0 '+topY+'L'+half+' '+mount;
        const baseY=dr?mount+12:mount;
        const load=()=>{
          let part=body?'':angled?rope(linePath):r(-5,53,10,9,gold);
          if(roll){
            part+=r(-52,mount,104,5,metal,1)+g(0,mount+33,spiralPipe(),.78);
          }else if(dr){
            const width=inputNum(d.width),span=inputNum(d.span);
            const halfBeam=width&&span?Math.min(66,Math.max(21,34*span/width)):49;
            const beamW=Math.max(halfBeam,half,40)+6;
            const axis=baseY+34;
            part+=r(-beamW,baseY-7,beamW*2,8,gold,2)+
              (sp?l('M'+(-half)+' '+mount+'v5M'+half+' '+mount+'v5',geometry,3):'')+
              r(-29,axis-20,58,40,rubber,3)+rep(10,j=>l('M'+(j*6-27)+' '+(axis-17)+'v33',steel,2.7))+
              [-34,28].map(u=>r(u,axis-25,7,50,paint('wood'),1)).join('')+
              (d.point==='shaft'?r(-halfBeam-6,axis-3,2*halfBeam+12,6,metal,1)+l('M-29 '+axis+'h58',wh,1.4,'4 3'):'')+
              [-1,1].map(sign=>{
                const u=halfBeam*sign;
                return rope('M'+u+' '+baseY+'V'+axis)+eye(u,baseY)+eye(u,axis)+
                  (d.point==='shaft'?r(u+sign*5-2,axis-6,4,12,gold,1):d.point==='lug'?l('M'+u+' '+axis+'H'+sign*34,amber,4):'');
              }).join('');
          }else if(body){
            part+=p('M-56 '+mount+'l19 -11h94l-19 11Z',lightBlue)+
              p('M-32 '+(mount-3)+'l9 -5h60l-10 5Z',steel)+r(-56,mount,94,36,metal,1)+
              p('M38 '+mount+'l19 -11v36l-19 11Z','#7e9ab3')+rep(4,j=>c(-43+j*22,mount+18,6,rubber))+
              rope('M-26 '+(mount-11)+'L0 '+topY+'L46 '+(mount-11))+eye(-26,mount-11)+eye(46,mount-11)+
              rope('M-46 '+mount+'L0 '+topY+'L26 '+mount)+eye(-46,mount)+eye(26,mount);
          }else{
            part+=r(-67,mount+2,134,24,rubber,10)+l('M-60 '+(mount+10)+'h119','#6b94b1',3)+e(-61,mount+14,7,11,metal,ink)+
              [-half,half].map(u=>r(u-3,mount,6,27,gold,1)).join('');
          }
          if(angled&&!body)part+=eye(-half,mount)+eye(half,mount);
          return part;
        };
        const stamp=(u,v,str,tone,w)=>g(u,v,r(0,0,w,22,tone,4,'none')+'<text x="'+w/2+'" y="15.5" text-anchor="middle" font-size="13.2" font-weight="800" fill="white"'+((str.length*7.8>w-10)?' textLength="'+(w-9)+'" lengthAdjust="spacingAndGlyphs"':'')+'>'+safe(str)+'</text>');
        const angleTxt=angled?(validAngle?(sp?'상부 ':body?'검토 ':'')+'θ '+fmt(theta)+'°':theta===null?'각도 미입력':'각도 범위 확인'):d.mode==='beam'?'빔 상부 1점':'치구 미확인';
        // The inset is a true horizontal-angle reading, independent of the perspective sketch.
        const angleInset=()=>{
          if(!angled||!validAngle)return '';
          const rad=theta*Math.PI/180;
          const ray=s=>[s*Math.cos(rad),-s*Math.sin(rad)];
          const axis=ray(38),edge=ray(24);
          return g(473,78,
            p('M0 0H24A24 24 0 0 0 '+edge+'Z','#cce2ff','none')+
            l('M0 0H59','#57718c',1.8)+l('M0 0V-40','#91a8bc',1.3,'3 3')+
            l('M24 0A24 24 0 0 0 '+edge,blue,2)+
            l('M0 0L'+axis,ready?blue:steel,3.5)+c(0,0,3.3,ink)+
            txt(42,14,'수평',11,'#405974')
          );
        };
        const cap=inputNum(d.capacity);
        const rate=cap&&positive(designGross)?designGross/cap:null;
        const barTone=rate===null?'#6a7584':rate>1||over?red:rate===1?'#88510e':blue;
        const bar=(rate===null?'정격 대조 전': '장비 '+fmt(100*rate)+'%');
        const label=jobs[k]+' · '+measure(mass,'kg')+' · 반경 '+measure(op,'m')+' · '+angleTxt;
        let side=r(0,0,560,260,'#f2f7fb',0,'none')+p('M0 151H560V211H0Z','#e2e9ee','none')+
          l('M0 155H560',wh,3,'22 12')+shadow(103,197,94,7)+shadow(x,196,59,6)+
          g(0,48,carrier,.8)+line(target(1),metal,8)+line(target(.64),gold,13)+line(target(.34),gold,17)+c(125,116,7,steel)+
          l('M'+(x-3)+' '+y+'V39M'+(x+3)+' '+y+'V39',ink,1.8)+c(x,y,6,gold)+r(x-8,37,16,9,gold)+l('M'+x+' 46v7',ink,3)+
          g(x,0,load())+eye(x,topY)+
          cone(212,202,.66)+cone(486,202,.66)+stripe(217,196,264,6)+person(523,199,.73,'guide')+
          stamp(480,97,'신호수',ink,74)+
          stamp(6,6,'붐 '+measure(boom,'m'),ink,137)+stamp(6,32,'하중 '+measure(mass,'kg'),blue,156)+
          stamp(6,58,bar,barTone,98)+r(109,64,50,9,'#d0dce7',2,'none')+r(109,64,50*Math.min(1,rate||0),9,barTone,2,'none')+
          stamp(439,6,angleTxt,ready?blue:inkTag,115)+angleInset()+
          l('M125 119V221M'+x+' 186V221','#4b6d8b',1.4,'4 4')+l('M125 218H'+x+'m-7 -4 7 4 -7 4M125 218l7 -4m-7 4 7 4',over?red:blue,2)+
          stamp((x+125)/2-73,207,'반경 '+measure(op,'m'),over?red:blue,146)+
          txt(280,249,(sp?'상부 한 줄 ':body?'줄 비교값 ':dr?'하부 한 줄 ':'줄 장력 ')+measure(sp?topLeg:leg,'kgf')+'   ·   '+(ready?'입력 조건 도식':'점선은 미확정 예시'),14,ready?ink:inkTag);
        return '<svg role="img" viewBox="0 0 560 260" aria-label="'+safe(label)+'"><defs>'+defs+'</defs>'+side+'</svg>';
      }
      const riskZone='M231 176L251 109H459L486 215H225Z';
      art=hill()+r(0,100,560,134,'#dbd3c4',0,'none')+
        l('M0 103H560M0 229H560',wh,3)+l('M0 221H560',wh,2,'20 12')+
        p(riskZone,ok?'#d8e9e6':'#f9cec2',tone,1.8,'6 4')+
        shadow(116,183,114,9)+shadow(355,195,105,9)+
        plate(75,16,134,ok?'지지 조건 확인':'지반 침하 위험',tone)+
        plate(482,16,144,k==='pipe'?'파형관 한 롤':k==='straight'?'PE 직관 한 본':k==='drum'?'세운 드럼 한 통':'맨홀 본체 · 4점형')+
        line('M135 121L228 76',steel,10)+line('M135 121L194 93',amber,14)+
        line('M121 99L354 13',metal,10)+line('M121 99L276 42',gold,16)+line('M121 99L205 68',gold,22)+
        l('M128 92L199 66M209 64L272 41','#ffeb99',3)+c(122,99,8,steel)+
        carrier+
        // Hoist rope, block, closed throat and master link at the load centreline.
        l('M351 14V40M359 14V40',ink,1.9)+c(355,14,9,gold)+c(355,14,3,steel)+r(345,34,20,14,gold)+stripe(345,34,20,8)+
        l('M355 48v4c-12 7 3 15 6 5',ink,4)+l('M356 52l5 5',steel,2)+eye(355,63)+
        (ok?cone(240,125,.55)+cone(461,125,.55):cone(248,124,.5))+
        (ok?person(516,200,.72,'guide')+plate(512,76,84,'양중 신호수',teal)+l('M484 96q-6 4 0 9M479 91q-11 9 0 19',teal,2.4):'');
      if(k==='pipe'){
        art+=r(285,192,140,8,paint('wood'),2)+p('M293 192v-10l17 10M417 192v-10l-17 10',gold)+
          (ok?line('M298 104L355 65L412 104',amber,4)+g(355,140,spiralPipe()):
            line('M355 63V97',red,4)+g(343,139,spiralPipe(false),1,9)+c(355,97,10,'none',red,3))+
          plate(83,215,124,ok?'고임목 · 받침판':'차량 고정 미흡',tone);
      }else if(k==='straight'){
        const support=x=>g(x,192,r(-25,0,50,7,paint('wood'),1)+p('M-25 0v-9l12 9M25 0v-9L13 0',gold,ink,1.6));
        const belt=x=>g(x,0,r(-5,-14,10,29,gold,2)+l('M-3 -12V13',wh,1)+l('M-5 -10l10 5','#ab680a',2)+eye(0,-14));
        const pipe=r(-103,-13,206,26,rubber,10)+l('M-95 -7H96','#7994a9',3)+l('M-95 3H100','#f79333',2)+
          e(-100,0,9,13,metal,ink)+e(-100,0,6,9,dark,ink);
        art+=support(302)+support(408)+
          (ok?line('M302 132L355 66L408 132',amber,5)+g(355,146,pipe+belt(-53)+belt(53)):
          line('M355 65V133',amber,6)+g(381,152,pipe+belt(-30),.94,13))+
          plate(83,215,124,ok?'고임목 · 받침판':'차량 고정 미흡',tone);
      }else if(k==='drum'){
        // Face-on winding with a visible flange edge and the exposed shaft ends.
        const flange=x=>g(x,137,r(-6,-42,12,84,paint('wood'),3)+rep(5,j=>l('M-4 '+(j*14-28)+'h8','#965b2b',1.3)));
        art+=r(285,191,140,9,paint('wood'),2)+p('M294 191v-10l17 10M416 191v-10l-17 10',gold)+
          (ok?r(349,63,12,11,gold)+r(277,71,156,11,gold,2)+l('M281 74h148','#fff2bc',2)+
            [286,424].map(x=>line('M'+x+' 83V137',metal,3.5)+eye(x,84)).join(''):
            line('M286 137L304 96L355 66L406 96L424 137',red,4))+
          r(313,104,84,66,rubber,4)+rep(12,i=>r(314+i*6.9,105,6.4,64,rubber,3,ink,1)+l('M'+(316+i*6.9)+' 111v13','#8bacc6',1.5))+
          flange(307)+flange(403)+r(272,133,29,8,metal,1)+r(409,133,29,8,metal,1)+
          l('M301 137H409',wh,1.5,'5 4')+
          [286,424].map((x,i)=>eye(x,137)+r(x+(i?7:-12),129,5,16,gold,1)).join('')+
          (ok?l('M288 107h10m-5 -3 5 3 -5 3M422 107h-10m5 -3 -5 3 5 3',teal,1.8):
          [305,405].map(x=>c(x,96,8,'none',red,3)).join(''))+
          plate(83,215,124,ok?'고임목 · 받침판':'차량 고정 미흡',tone);
      }else{
        art+=p('M261 188L289 177H452L427 201H259Z','#896d5b')+p('M269 189L291 182H441L425 196H269Z',dark)+
          p('M274 132L315 112H440L399 132Z',lightBlue)+p('M301 127L324 117H413L391 127Z',rubber)+
          p('M274 132H399V174H274Z',metal)+p('M399 132L440 112V154L399 174Z','#7d94a9')+
          rep(4,j=>c(293+j*29,151,8,rubber))+e(420,142,6,9,rubber,ink)+
          [[289,132],[385,132],[328,112],[423,112]].map(([x,y],i)=>i===3&&!ok?
            c(x,y,9,wh,red,2)+l('M419 108l8 8m0 -8 -8 8',red,3):
            line('M355 65L'+x+' '+y,metal,3)+eye(x,y)).join('')+plate(83,215,124,ok?'단부 이격 확인':'차량 고정 미흡',tone);
      }
      art+=ok?stripe(237,214,236,8)+cone(236,222,.68)+cone(474,222,.68)+
        l('M474 211L463 136',amber,4)+l('M474 211L463 136',ink,4,'6 6')+plate(355,217,120,'하부 출입 금지',ink):
        person(419,213,.62,'watch')+l('M230 216H399',red,2,'7 6')+plate(322,216,104,'통제선 미확보',red);
    }
    if(k==='lid'){
      const lid=(x,y)=>g(x,y,e(0,3,47,17,rubber,ink)+e(0,-2,47,17,metal,ink)+e(0,-2,41,13,lightBlue,steel)+rep(5,i=>l('M'+(i*9-18)+' -12v20',steel,1.3))+r(-33,-6,7,8,ink)+r(26,-6,7,8,ink));
      art+=r(0,179,560,56,'#c3d7dc',0,'none')+l('M0 179H560',wh,4)+l('M29 209H341m-12 -6 12 6 -12 6',teal,3)+txt(104,198,'보행로',13)+
        (ok?fence(100,106,351,29):cone(121,107,.8))+
        e(194,136,70,26,metal,ink)+e(194,135,62,21,dark,ink)+
        (ok?lid(366,143)+r(313,137,9,15,gold)+r(410,137,9,15,gold)+
          fence(95,173,357,19)+l('M95 153V70M452 153V70',amber,5)+
          l('M321 113h90M336 113v29h8M396 113v29h-8',ink,5)+l('M321 113h90M336 113v29h8M396 113v29h-8',amber,2.5)+
          plate(190,49,110,'개구부 방호',teal):lid(395,210)+lineTool());
      function lineTool(){return l('M368 212L435 152',ink,8)+l('M368 212L435 152',red,5)+l('M368 212l-13 2',steel,6)+cone(262,165,.7);}
      art+=person(49,161,.89,'guide')+person(506,162,.9,'signal')+plate(371,39,131,ok?'구획 안에 거치':'통로에 방치',tone);
    }
    if(k==='empty'){
      art+=r(0,146,560,90,'#a38469',0,'none')+r(136,145,85,84,ink)+r(332,145,85,84,ink)+r(219,171,115,58,dark,0,'none')+
        l('M91 102H122Q151 102 157 166T200 211H350Q377 211 387 144T465 106',ink,10)+
        l('M91 102H122Q151 102 157 166T200 211H350Q377 211 387 144T465 106',amber,5)+
        r(437,114,104,25,metal)+r(452,100,64,28,rubber)+rep(7,i=>r(454+9*i,101,7,26,steel,1))+
        l('M442 139l-9 14M533 139l9 14',ink,4)+c(78,103,38,paint('wood'))+c(78,103,30,rubber)+c(78,103,16,steel)+c(78,103,6,amber)+
        (ok?l('M59 141L78 103L98 141H59',ink,6)+c(78,103,6,teal,wh)+r(48,138,62,6,steel):l('M68 92l21 21M89 92l-21 21',red,5))+
        fence(137,144,85,30)+fence(332,144,85,30)+person(240,145,.67,'watch')+person(312,145,.67,'watch')+
        (ok?plate(207,192,109,'내부 0명',teal):person(192,219,.59,'watch'))+
        l('M91 42H461',tone,2,'6 4')+plate(276,42,159,ok?'모든 개소 확인 후 구동':'퇴거 미확인 · 정지',tone)+
        plate(77,25,83,'드럼 측')+plate(486,25,88,'윈치 측')+plate(484,194,99,ok?'회신 확인':'교신 두절',tone);
    }
    const flags=points.map(([, , , , ,bad,good,xy],i)=>{
      const [x,y]=xy.slice(ok?2:0);
      return '<g data-pin="'+i+'">'+c(x,y,16,tone,wh,3)+txt(x,y+6,i+1,17,wh)+'</g>';
    }).join('');
    const caption=points.map((a,i)=>g(7+183*i,248,r(0,-11,178,24,tone,4,'none')+txt(89,6,(i+1)+'  '+a[ok?6:5],13,wh))).join('');
    const desc=points.map(row=>row[ok?6:5]).join(', ');
    return '<svg class="cmp-art" viewBox="0 0 560 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+safe(data[0]+' · '+(ok?'개선 예시':Object.hasOwn(drawingLabels,k)?'위험 예시':'기동팀 지적 재현')+' · '+desc)+'"><defs>'+defs+'</defs><rect width="560" height="268" fill="#f6fafc"/>'+art+flags+r(0,235,560,33,wh,0,'none')+caption+'</svg>';
  }

  let scene='space',sceneScope='';
  const marked=new Set();
  const fieldChoices=el('field-choices');
  const sceneBody=el('field-result');
  const nameMap=Object.fromEntries(Object.entries(scenes).map(([k,value])=>[k,k==='lift'?'훅·슬링 상세':value[0]]));
  const fieldWork=()=>workOptions.filter(i=>i.checked).map(i=>i.value);
  const realDrawing=k=>allowedDrawings.some(item=>item.id===k);
  const fieldKey=()=>fieldWork().join('/')+'-'+activeDrawing;
  const pairKey=k=>k==='lid'?'lift space':k==='empty'?'pull space':k==='body'&&fieldWork().includes('dig')?'lift dig':whole[k]?.pair;
  function matchingScenes(selected){
    const matching=Object.keys(drawingLabels).filter(realDrawing);
    const order=[...matching,...selected.filter(k=>Object.hasOwn(scenes,k))];
    if(selected.includes('lift'))order.push('truck');
    return Array.from(new Set(order));
  }
  function renderChoices(){
    const work=fieldWork();
    const priority=matchingScenes(work);
    const group=keys=>switches(Object.fromEntries(keys.map(k=>[k,nameMap[k]])),scene,'data-scene');
    const rest=Object.keys(scenes).filter(k=>!priority.includes(k));
    const labels={dig:'관로',pull:'케이블',lift:'중량물',space:'맨홀·밀폐',electric:'전기',traffic:'교통'};
    const tags=work.map(k=>'<b data-work-color="'+k+'">'+labels[k]+'</b>').join('');
    const stage=stageOptions.find(i=>i.checked).labels[0].textContent.trim();
    el('scene-scope').innerHTML='<strong>'+stage+'</strong>'+ (tags||'<span>공통 · 전체 사례</span>')+'<a href="#work-picker">공종 변경</a>';
    const more=priority.length&&rest.length;
    const moreOpen=more&&(rest.includes(scene)||fieldChoices.querySelector('.scene-rest[open]')||matchMedia('(min-width: 761px)').matches);
    fieldChoices.innerHTML=(priority.length?'<div class="desk-switch scene-matches"><span>관련 장면</span>'+group(priority)+'</div>':'')+
      (more?'<details class="scene-rest"'+(moreOpen?' open':'')+'><summary>다른 사례 '+rest.length+'</summary><div class="desk-switch">'+group(rest)+'</div></details>':
      rest.length?'<div class="desk-switch"><span>장면 선택</span>'+group(rest)+'</div>':'');
  }
  function scenePhase(){
    const phase=stageOptions.find(i=>i.checked);
    const pair=pairKey(scene);
    const selected=fieldWork();
    const triple=selected.includes('space')&&selected.includes('lift')&&selected.includes('pull')&&['empty','drum'].includes(scene);
    const items=combinations.filter(([id])=>id.split(' ').every(k=>selected.includes(k)));
    const focus=items.find(([id])=>id===(triple?'lift pull space':pair))||
      (!pair&&items.find(([id])=>id.split(' ').includes(scene)));
    if(!focus)return '';
    const at=['all','plan','start','monitor','restart','close'].indexOf(phase.value);
    const what=at?focus[3+at]:focus[3];
    return '<p class="scene-step"><b>'+phase.labels[0].textContent.trim()+' · '+focus[1]+'</b> '+what+'</p>';
  }
  function fieldTools(){
    if(!Object.hasOwn(drawingLabels,scene))return '';
    const card=el('rig-'+scene);
    const refs=card.querySelector('.rig-ref');
    const appendix=refs?refs.innerHTML:'';
    const links=Object.hasOwn(whole,scene)?'<button type="button" data-related="lift">훅·슬링 상세</button><a href="#planner">'+jobs[scene]+' 계획서</a>':'<a href="#confined-details">진입 요건</a>';
    return '<div class="scene-tools"><details><summary>'+(scene==='empty'?'구동 순서':'체결 방법')+' 보기</summary><div class="scene-detail"><figure>'+card.querySelector('svg').outerHTML+'</figure><div class="rig-info">'+card.querySelector('dl').outerHTML+
      '<p>'+appendix+'</p></div></div></details>'+links+'<a href="#inspection">감리 검측표</a></div>';
  }
  function chooseScene(key){
    if(!Object.hasOwn(scenes,key))return;
    scene=key;
    if(realDrawing(key)&&key!==activeDrawing)showDrawing(key);
    sceneScope=fieldKey();
    showField();
  }
  function openField(first,selected){
    const asked=params.get('scene');
    const draw=Object.hasOwn(drawingLabels,activeDrawing)?activeDrawing:['line','coil'].includes(activeDrawing)?'drum':'';
    const auto=draw||(selected.includes('space')?'space':selected[0])||'space';
    // Older links specified "lift" even when a specific load had been chosen.
    if(first&&Object.hasOwn(scenes,asked)&&!(draw&&asked==='lift'&&params.get('detail')!=='1'))scene=asked;
    else if(sceneScope!==fieldKey())scene=auto;
    chooseScene(scene);
  }
  const showField=()=>{
    const [title,sub,color,source,stop,evidence,code,...points]=scenes[scene];
    shareField.hidden=true;shareFeedback.textContent='';
    el('scenes').style.setProperty('--ink',color);
    renderChoices();
    const links=scene==='lift'?'<a href="#planner">계획서 작성</a>':scene==='space'?'<a href="#confined-details">측정·구조 기준</a>':scene==='dig'||scene==='pull'?'<a href="#inspection">감리 검측표</a>':'';
    sceneBody.innerHTML=comparison()+scenePhase()+fieldTools()+'<p class="field-stop"><b>중지 조건</b> '+stop+'</p><p class="field-evidence"><b>촬영·기록</b> '+evidence+'</p>'+
      '<details class="field-checks" open><summary><span>'+title+' · 현장 체크리스트와 배치도</span><b id="field-count" aria-live="polite"></b></summary>'+
      '<div class="field-grid"><div class="field-picture">'+siteDrawing(scene)+'<p>교육용 개념도 · 축척 없음　번호별 설명을 확인하세요.</p></div><div class="field-list">'+
      points.map(([, ,name,body],i)=>'<label data-mark="'+i+'"><b>'+(i+1)+'</b><span><strong>'+name+'</strong> '+body+'</span><input type="checkbox" aria-label="'+name+' 확인" '+(marked.has(scene+i)?'checked':'')+'></label>').join('')+
      '</div></div></details>'+
      '<div class="field-end"><span>근거　'+source+'</span><a href="#task-'+code+'">일정표 '+code+'</a>'+links+'<button id="field-clear" type="button" class="button">이 장면 초기화</button></div>';
    countField();
  };
  function countField(){
    const count=sceneBody.querySelectorAll('input:checked').length;
    el('field-count').textContent='현장 확인 '+count+' / 5';
    for(const label of sceneBody.querySelectorAll('[data-mark]')){
      sceneBody.querySelector('[data-dot="'+label.dataset.mark+'"]').classList.toggle('marked',label.querySelector('input').checked);
    }
  }
  function sceneContent(){
    const [title,sub,,source,stop,evidence,,...points]=scenes[scene];
    const heading='지적 사례와 개선 예시 · '+title;
    printOnly('<h1>'+heading+'<small>교육용 재현 그림 · 축척 없음</small></h1>'+comparison(true)+scenePhase()+
      '<p class="record-hold"><b>중지 조건</b>　'+stop+'</p><p><b>촬영·기록</b>　'+evidence+'</p>'+
      '<h3>작업 전 확인 · '+sub+'</h3>'+
      points.map(([, ,name,body],i)=>'<p class="cmp-paper">'+(marked.has(scene+i)?'☑':'□')+' <b>'+name+'</b>　'+body+'</p>').join('')+
      '<p>근거　'+source+'　사례를 교육용으로 재구성했습니다. 그림과 체크 개수는 공식 점수나 작업 승인을 의미하지 않습니다.</p>'+
      '<div class="signs">현장　　　　　　　　　　 확인일　　　　　　　　　　 확인자　　　　　　　　　　 </div>',heading);
  }
  fieldChoices.onclick=e=>{if(e.target.dataset.scene){chooseScene(e.target.dataset.scene);fieldChoices.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});}};
  sceneBody.onchange=e=>{
    const label=e.target.closest('[data-mark]');
    if(!label)return;
    if(e.target.checked)marked.add(scene+label.dataset.mark);else marked.delete(scene+label.dataset.mark);
    countField();
  };
  sceneBody.onclick=e=>{
    if(e.target.dataset.related){chooseScene(e.target.dataset.related);window.scrollTo({top:0,behavior:'instant'});}
    if(e.target.id==='field-clear'){
      for(let i=0;i<5;i++)marked.delete(scene+i);
      showField();
    }
  };
  el('field-print').onclick=sceneContent;
  function comparison(print=false) {
    const [title,lead,note,...rows]=debrief[scene];
    const composite=Object.hasOwn(drawingLabels,scene);
    const panels=[false,true].map(ok=>'<div class="cmp-side '+(ok?'fix':'fault')+'"><div class="cmp-bar"><span>'+(ok?'✓':'×')+'</span>'+(ok?'100점 현장 · 개선 예시':composite?'위험 예시 · 지적사례 응용':'안전기동팀 · 실제 지적 재현')+'</div>'+twin(scene,ok,print)+'</div>').join('');
    const table=rows.map(([label,observed,risk,action,source],i)=>
      '<div class="cmp-line" data-issue="'+i+'"><div class="cmp-key"><b>'+(i+1)+'</b><div><strong>'+label+'</strong><small>'+source+'</small></div></div>'+
      '<div class="cmp-find"><strong>'+observed+'</strong><span>'+risk+'</span></div><div class="cmp-act">'+action+'</div></div>').join('');
    return '<div class="cmp"><div class="cmp-top"><h3>'+title+'</h3><span>'+lead+'</span>'+(print?'':'<button type="button" class="button" id="cmp-open">그림 확대</button>')+'</div>'+
      '<div class="cmp-pair">'+panels+'</div>'+
      '<div class="cmp-head"><span>확인 위치 · 근거</span><span>'+(composite?'위험 예시와 예상 결과':'지적 내용과 위험')+'</span><span>현장 개선 방법</span></div>'+table+
      '<p class="cmp-note"><b>'+(composite?'교육용 재구성 · 날짜는 2026년 기동팀 일일보고 기준':'2026년 안전점검기동팀 일일보고 · PDF 쪽수')+'</b>　'+note+'</p></div>';
  }
  const detailDialog=document.createElement('dialog');
  detailDialog.id='cmp-zoom';
  detailDialog.setAttribute('aria-labelledby','zoom-title');
  document.body.append(detailDialog);
  detailDialog.addEventListener('close',()=>{if(!detailDialog.open)detailDialog.replaceChildren();});
  function enlarge(){
    detailDialog.innerHTML='<div class="cmp-top"><h3 id="zoom-title">'+debrief[scene][0]+' · 사례 재현</h3><button class="button" type="button" autofocus>닫기</button></div><div class="cmp-zoom-body"></div>';
    const pair=sceneBody.querySelector('.cmp-pair').cloneNode(true);
    for(const item of pair.querySelectorAll('[id]'))item.id+='zoom';
    for(const item of pair.querySelectorAll('[fill],[stroke]'))for(const attr of ['fill','stroke']){
      const value=item.getAttribute(attr);
      if(value&&value.startsWith('url(#'))item.setAttribute(attr,value.slice(0,-1)+'zoom)');
    }
    detailDialog.querySelector('.cmp-zoom-body').append(pair);
    detailDialog.querySelector('button').onclick=()=>detailDialog.close();
    detailDialog.showModal();
    detailDialog.scrollTop=0;
  }
  function highlight(i) {
    for(const item of sceneBody.querySelectorAll('[data-pin],[data-issue]'))item.classList.toggle('cmp-active',i!==undefined&&(item.dataset.pin??item.dataset.issue)===i);
  }
  sceneBody.addEventListener('pointerover',e=>{
    const item=e.target.closest('[data-pin],[data-issue]');
    if(item)highlight(item.dataset.pin??item.dataset.issue);
    else if(e.pointerType==='mouse')highlight();
  });
  sceneBody.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')highlight();});
  sceneBody.addEventListener('click',e=>{
    if(e.target.closest('#cmp-open'))enlarge();
  });
  el('lp-jump').onclick=()=>el('lp-output').scrollIntoView({behavior:'instant'});
  // Public catalogue points only. Keep equipment identifiers, field readings and load charts out of URLs.
  const equipmentKinds={winch:'윈치·풀러',truck:'풀링·철거 차량',mcm:'MCM 공법',reel:'드럼 권취차',crane:'카고크레인',base:'차량 치수'};
  const equipmentSources={
    cw:['청우에스이 · 릴와인더 풀라','https://www.cwse.co.kr/comm/shop/item.php?it_id=1423784572'],
    zeck:['ZECK · 2026 카탈로그에서 형식 검색','https://www.zeck-gmbh.com/katalog/zeck-katalog-en.pdf'],
    su:['수성케이블 · 윈치차량 보유 사양','https://suseongcable.com/equipment'],
    ms:['M’s Works · 특장차 기본 사양','https://m-s-works.com/link/product.html'],
    nb:['노부하라전공 · 보유 장비 원문','https://nobuhara-pli.com/equipments/'],
    kea:['산업통상자원부 고시 제2015-46호 · 전력신기술 제100호','https://www.kea.kr/sub_news/announce.php?b_name=announce&mode=view&number=2344'],
    k12:['광림 · KS1256G-Ⅱ 주요제원','https://www.kanglim.com/product/details?ca_id=01&idx=49'],
    k20:['광림 · KS2056H 주요제원','https://www.kanglim.com/product/details?ca_id=0101&idx=37'],
    k23:['광림 · KS2300 계열 주요제원','https://www.kanglim.com/product/details?ca_id=01&idx=38'],
    hd:['현대자동차 · 2026.05 파비스 직진식 패키지','https://www.hyundai.com/ccontents/carmng/CP00000304/pavise-2026-05-spec.pdf'],
    cable:['일진전기 · 초고압 케이블 설치 및 시공, 30쪽 (검토 항목 참고)','https://www.iljinelectric.com/assets/files/pdf/uhv_cable_kr.pdf#page=30'],
    law:['안전보건규칙 제147조 · 설계기준 준수','https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1016700525']
  };
  const eqSource=k=>'<a target="_blank" rel="noopener noreferrer" href="'+safe(equipmentSources[k][1])+'">'+equipmentSources[k][0]+' ↗</a>';
  const forceText=kgf=>fmt(kgf)+' kgf ≈ '+(kgf*0.00980665).toFixed(2)+' kN';
  const dims=arr=>arr.map(fmt).join(' × ')+' mm';
  const cw=(id,reels,weight)=>({id,kind:'winch',name:'청우에스이 CW24-10T'+reels+'R',src:'cw',tag:'국내 제조사',max:98.0665,speed:69,row:['10,000 kgf','69 m/min',fmt(weight)+' kg'],
    facts:[['최대 견인력',forceText(10000)],['최고 속도','69 m/min'],['장비 중량',fmt(weight)+' kg'],['구성','캡스턴 2개 · 릴 '+reels+'개'],['엔진','디젤 105 PS / 3,600 rpm'],['전장 × 전폭 × 전고','6,100 × 2,000 × 1,700 ¹']],
    note:'¹ 원문에 치수 단위가 없습니다. 도면과 실측값으로 확인하세요. 로드셀은 한쪽 또는 양쪽에 장착할 수 있어 실제 채널과 장력·속도 기록 기능을 확인합니다.'});
  const zeck=(id,name,kn,speed,full,size,weight,diameter)=>({id,kind:'winch',name,src:'zeck',tag:'해외 제조사',row:[kn+' kN',speed+' km/h','약 '+fmt(weight)+' kg¹'],max:kn,speed:speed*1000/60,atMax:full*1000/60,
    facts:[['최대 견인력',kn+' kN'],['최대 견인 시 속도',full+' km/h = '+fmt(full*1000/60)+' m/min'],['최고 속도',speed+' km/h ≈ '+fmt(speed*1000/60)+' m/min'],['장비 중량','약 '+fmt(weight)+' kg · 로프 제외'],['캡스턴','2개 · Ø'+diameter+' mm'],['전장 × 전폭 × 전고','약 '+size+' m']],
    note:'최대 견인 시의 속도와 최고 속도를 구별하세요. 운반 중량에 로프·부속품을 반영하고 실제 운전점의 성능을 확인합니다.'});
  const craneModel=(id,name,src,stages,r,h,points)=>({id,name,src,kind:'crane',radius:r,tag:'국내 제조사',points,row:[fmt(points[1][1])+' kg',r+' m',h+' m'],
    facts:[['장착 가능 차량','5 t 이상'],['붐','6각 '+stages+'단'],['최대 작업반경',r+' m'],['최대 작업높이',h+' m']],
    note:(id==='ks2306'?'최대반경은 20.5 m이고 마지막 하중 공시점은 20.3 m입니다. ':'')+'제조사 주요제원 중 괄호 밖 수치입니다. 장착 차급은 인양능력이 아닙니다. 대표점 사이 보간이나 외삽을 하지 마세요.'});
  const chassis=(id,name,length,wb,deck)=>({id,name:'파비스 '+name,src:'hd',kind:'base',tag:'국내 제조사',row:[fmt(length),fmt(wb),fmt(deck)],
    facts:[['현대 파비스 4×2','5.5 t 카고크레인 패키지 · 직진식'],['전장 × 전폭 × 전고',dims([length,2400,2865])],['축간거리',fmt(wb)+' mm'],['적재함 장 × 폭 × 고',dims([deck,2280,400])],['표기 최대적재량','5.5 t'],['차량총중량 (GVW)','15.5 t']],
    note:'기본 패키지의 대표값입니다. 크레인 장착 후 완성차의 적재량·전고·축하중과 지지대 전개 폭은 등록증과 실제 장비에서 확인하세요. 특정 크레인과의 조합은 미확인입니다.'});
  const reelTruck=(id,weight,lwh,flange,payload)=>({id,kind:'reel',name:'M’s Works '+id.toUpperCase(),src:'ms',tag:'일본 제조사',flange,row:[weight+' t',payload,fmt(flange)+' mm'],
    facts:[['전장 × 전폭 × 전고',dims(lwh)],['차량총중량',weight+' t'],['드럼 측판 지름','1,800 ~ '+fmt(flange)+' mm'],['최대적재량 표기',payload]],
    note:'권취용 특장차의 기본 사양입니다. 적재량을 구동력이나 인양 허용값으로 사용하지 마세요. 드럼 전체 폭·축경과 지지부 호환성은 제작도에서 별도로 확인합니다.'});
  const equipmentList=[
    cw('cw1',1,4200),cw('cw2',2,4500),
    zeck('z414','ZECK SPW 3.5 E Z414',35,4,1.2,'3.3 × 1.7 × 1.7',1300,350),
    zeck('z431','ZECK SPW 7.5 Z431',75,4.7,1.5,'4.3 × 2.2 × 1.9',2700,450),
    {id:'pto',kind:'truck',name:'수성케이블 유압 윈치차',tag:'국내 보유사',src:'su',row:['풀링','미공개','미공개'],
      facts:[['구동','차량 PTO · 유압'],['견인부','대형 캡스턴'],['조작·계측','전자식 풋스위치 · 장력계'],['안전장치','비상정지 · 유압식 아웃트리거']],
      note:'공개 안내에 모델별 장력·속도와 차량 치수가 없습니다. 반입 업체의 명판 사진, 속도별 견인력표와 완성차 도면을 받으세요.'},
    {id:'mu030',kind:'truck',name:'M’s Works MU030',tag:'일본 제조사',src:'ms',row:['윈치차','7 t ¹','미공개'],
      facts:[['최대 장력','7 t (원문 표기)'],['전장 × 전폭 × 전고',dims([5390,1960,2800])],['권취량','Ø18 mm · 600 m'],['거리·장력 기록','10인치 화면 · CF 저장']],
      note:'제작사 기본 사양입니다. 최대 장력의 단위와 운전 조건은 해당 차량의 성능표로 확인하세요. 다른 차량이나 MCM에 이 값을 적용하지 마세요.'},
    ...['isuzu','hino'].map((id,i)=>({id,kind:'truck',tag:'일본 보유사',src:'nb',name:i?'Hino 13 t 철거차':'Isuzu 4 t 윈치차',row:[i?'철거':'풀링','8,000 kgf','3,500 kgf'],
      facts:[['윈치 최대 견인력',forceText(8000)],['최고 속도 시 견인력',forceText(3500)],['기본 차량',i?'Hino 13 t':'Isuzu 4 t'],i?['드럼 구동 최대 인장력',forceText(5000)]:['차량 중량','6.7 t']],
      note:'해외 보유 차량 사례입니다. 최고 속도의 수치는 공개되지 않았습니다. '+(i?'드럼 구동력과 윈치 견인력을 합산하지 않습니다.':'기본 차급과 실제 차량 중량을 구분하세요.')})),
    {id:'mcm',kind:'mcm',name:'MCM 다회선 포설',tag:'공법 고시',src:'kea',facts:[['동시 신설','최대 2회선'],['인입롤러 선출장치','최대 6드럼'],['속도 제어','계산장력과 포설장력 비교 후 자동 조절'],['적용 범위','동일 경과지 신설·철거, 철거·탈피·절단 병행']],
      note:'Multi Cable Machine의 고시상 공법 범위입니다. 차량별 허용장력·속도·크기·자동정지 성능은 고시만으로 확인할 수 없습니다. 실제 장비 자료를 별도로 요청하세요.'},
    reelTruck('mw080',8,[5975,2100,2250],3000,'2.5 t 이상'),
    reelTruck('mw140',14.5,[6655,2480,2500],3200,'6 t'),
    reelTruck('mw200',20,[7220,2480,2550],3200,'8 t'),
    craneModel('ks1256','광림 KS1256G-Ⅱ','k12',6,18.7,21.7,[[2,6600],[6,2350],[10,1210],[18.7,300]]),
    craneModel('ks2056','광림 KS2056H','k20',6,20.3,23.3,[[2.4,7100],[6,2700],[12,1050],[20.3,400]]),
    craneModel('ks2306','광림 KS2306','k23',6,20.5,23.3,[[2,7600],[6,3280],[12,1380],[20.3,600]]),
    craneModel('ks2307','광림 KS2307','k23',7,22.8,25.8,[[2,7600],[6,3300],[12,1300],[22.8,400]]),
    craneModel('ks2307t','광림 KS2307T','k23',7,22.8,25.8,[[2,7600],[6,3300],[12,1350],[22.8,400]]),
    chassis('p43','장축',7800,4300,5300),chassis('p49','초장축',8750,4900,6250),chassis('p54','초장축플러스 7.0',9500,5400,7000)
  ];
  const eqById=id=>equipmentList.find(e=>e.id===id);
  const eqCranes=equipmentList.filter(e=>e.points);
  const eqRecords=new Map();
  const eqKey=e=>e.kind==='mcm'?'mcm-'+el('eq-slot').value:e.id;
  let unit=equipmentList[0],eqChosen='',eqOpened=false;
  const eqTableTitles={winch:['최대 견인력','최고 속도','장비 중량'],truck:['용도','최대 장력','최고속 시'],reel:['총중량','최대적재량','측판 최대경'],crane:['6 m 하중','최대반경','최대높이'],base:['전장 mm','축간 mm','적재함 길이 mm']};
  const eqGuides={
    winch:['최대 견인력과 최고 속도는 서로 다른 조건일 수 있습니다. 운전 속도에서 허용되는 견인력을 확인하세요.','로프 규격·권취층과 본체 고정 방식을 대조하고, 굴곡부 측압·최소 곡률반경을 별도로 검토합니다.','장력계 교정, 비상정지와 무전 시험을 기록합니다. 견인 중 맨홀·전력구 내부와 로프 반동 구역을 비웁니다.'],
    truck:['완성차 등록증·축하중·진입로와 지지대 설치 공간을 확인하고, 차량 고정과 로프 반력 지지 방식을 검토합니다.','계획 속도에서의 견인력과 제동·장력기록 기능을 확인합니다. 회전체 접근을 막고 포설·철거 구역을 구분합니다.','비상정지 시험과 전 구간 통신을 확인합니다. 견인 중 맨홀·전력구 내부와 로프 반동 구역을 비웁니다.'],
    mcm:['반입 장비의 회선·채널·드럼 배치를 도면에 표시합니다. 신설·철거 경로와 절단부, 드럼 회전부를 구획합니다.','자동 속도 제어와 초과장력 긴급정지는 각각 확인합니다. 채널별 센서 교정·설정 근거와 제조사 절차에 따른 작동시험 기록을 받습니다.','포설 중 맨홀·전력구 내부를 비웁니다. 통신 두절·이상 장력 시 전 장비를 정지하고 재가동을 통제합니다.'],
    reel:['반입 차량 등록증과 제작도에서 드럼 측판 간격·축·지지구·잠금 방식과 실제 적재 한계를 확인합니다.','빈 드럼과 케이블을 포함한 총중량, 차량 축하중과 운행 중 드럼 구름·이탈 방지 조치를 대조합니다.','회전부와 끼임 구역 접근을 통제합니다. 제동·비상정지와 무전 시험 후 승인된 절차로 권취합니다.'],
    crane:['장비번호와 검사증, 제조사 사용설명서 및 해당 형식의 전 작업범위 하중표를 받습니다.','붐 길이·인출 폭·선회 방향·작업반경별 정격과 훅·부속품 공제 기준을 전 경로에서 대조합니다.','지지반력·지내력·받침판과 굴착단 이격을 검토합니다. 하부 출입을 통제하고 계획서에 도면과 근거를 첨부합니다.'],
    base:['차량등록증과 특장 완료 후 제원도를 받아 적재상태의 총중량·축하중과 전고를 대조합니다.','회전 궤적·경사·상부 장애물과 진입로 폭을 확인합니다. 작업 시 지지대·받침판과 회전부가 차지하는 폭을 따로 잽니다.','도면에 작업 구획과 보행자 우회로, 굴착단·맨홀·지하 구조물 위치를 표시합니다.']
  };
  const eqIsPull=e=>['truck','winch','mcm'].includes(e.kind);
  function eqTable(e){
    const k=e.kind;
    if(k==='mcm')return '<div class="eq-process"><b>① 드럼·인입롤러</b><span>→</span><b>② 구간별 장력 계측</b><span>→</span><b>③ 속도 제어</b></div>';
    return '<table class="eq-compare"><thead><tr><th scope="col">형식 선택</th>'+eqTableTitles[k].map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+
      equipmentList.filter(o=>o.kind===k).map(o=>'<tr class="'+(o===e?'is-chosen':'')+'"><th scope="row"><button type="button" data-eq-id="'+o.id+'" aria-pressed="'+(e===o)+'">'+o.name+'</button></th>'+o.row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
      '<p class="eq-small">'+({winch:'¹ ZECK 중량은 로프 제외 · 1 kgf = 0.00980665 kN',truck:'¹ MU030은 원문 단위 · 최고속 시 열은 해당 속도의 견인력입니다.',reel:'기본 특장 사양 · 차량총중량과 드럼 적재 한계를 구분하세요.',base:'직진식 패키지 대표 치수 · 특장 완성차 실측 필요',crane:'6 m 하중은 대표 하중능력입니다. 작업계획서에는 실제 장비 정격표를 사용하세요.'}[k])+'</p>';
  }
  function eqDetail(e,paper=false){
    const bars=e.points?'<div class="eq-bars"><strong>작업반경별 하중능력 · 공개된 4개 지점만 표시</strong>'+e.points.map(([r,w])=>'<div><span>'+r+' m</span><i><b style="width:'+w/76+'%"></b></i><strong>'+fmt(w)+' kg</strong></div>').join('')+'</div>':'';
    const second=eqIsPull(e)?'cable':e.points?'law':'';
    return '<h3><small>'+e.tag+'</small>'+e.name+'</h3><div class="eq-facts">'+e.facts.map(([a,v])=>'<div><span>'+a+'</span><b>'+v+'</b></div>').join('')+'</div>'+bars+
      '<p class="eq-note">'+e.note+'</p><div class="eq-refs">'+eqSource(e.src)+(second?eqSource(second):'')+'</div>'+
      (paper?'<p class="eq-small">'+safe(equipmentSources[e.src][1])+'</p>':'');
  }
  function eqFields(e){
    const list=[['site','현장·개소 / 확인일','현장명 · 일자'],['serial','반입 형식·장비번호','명판·등록증 대조'],['doc','장비 제원표 근거','문서명·개정일·쪽'],['size','실제 장 × 폭 × 고 (mm)','특장 완료 후 치수']];
    if(eqIsPull(e)){
      if(e.kind==='mcm')list.push(['lines','동시 회선 수','회선','n'],['drums','거치 드럼 수','드럼','n']);
      list.push(['channel','회선·장력계 채널','비교할 측정 위치 1곳'],['speed','계획 속도 (m/min)','실제 운전점','n'],
        ['rated','운전점 허용 견인력 (kN)','속도·권취층 반영','n'],['cable','케이블·인입구 허용 (kN)','인입 방법별 작은 값','n'],
        ['gear','로프·연결구 한계 (kN)','동일 위치로 환산','n'],['plan','계산 최대장력 (kN)','해당 채널','n'],
        ['stop','장력 정지 설정 (kN)','승인된 설정값','n'],['peak','기록 최대장력 (kN)','작업 후 기록','n'],
        ['bend','굴곡부 검토 근거','측압·곡률·고정부 반력'],['test','정지 시험·검교정','일자·결과·기록 번호']);
      if(e.kind==='mcm')list.push(['layout','배치·신설/철거 구분','드럼 번호·도면'],['log','채널별 장력 기록','센서 번호·기록 파일']);
    }else if(e.points)list.push(['boom','붐 길이·선회 구역','작업 위치와 방향'],['radius','경로상 최대 반경 (m)','A → 경유 → B','n'],['support','지지 조건','전개 폭·받침·지반'],['chart','정격표 위치·공제 기준','페이지·행·훅 포함 여부']);
    else if(e.kind==='reel')list.push(['diameter','드럼 측판 지름 (mm)','실측 지름','n'],['axle','드럼 폭·축경 (mm)','치수 및 제작도 대조'],['mass','반입 총 적재물 (kg)','드럼·케이블·부속','n'],['payload','실차 허용적재량 (kg)','등록증·구성 확인','n'],['restraint','드럼 지지·이탈 방지','지지대·잠금·고정'],['test','제동·비상정지','시험일·결과']);
    else list.push(['gross','운행 총중량·축하중','등록증·계근표 대조'],['width','작업 시 점유 폭 (mm)','지지대·받침판 포함','n'],['access','진입 가능 공간','높이·유효폭·회전'],['zone','설치 구역','작업 차량·보행로 구획']);
    return [...list,['finding','보완 사항·첨부','제원표·시험기록·도면'],['reviewer','확인자','소속·성명']];
  }
  function eqCheck(e,d){
    const n=k=>inputNum(d[k]),msg=[];
    const invalid=eqFields(e).filter(([k,,,t])=>t&&d[k]&&!n(k)).map(([,label])=>label);
    if(invalid.length)msg.push('양수로 입력하세요 (소수점 4자리까지) · '+invalid.join(', '));
    if(e.kind==='mcm'){
      for(const [k,limit,label] of [['lines',2,'회선'],['drums',6,'드럼']])if(n(k)&&(!Number.isInteger(n(k))||n(k)>limit))msg.push(label+' 수가 고시상 범위와 다릅니다.');
    }
    if(eqIsPull(e)){
      if(e.speed&&n('speed')>e.speed)msg.push('계획 속도가 공개 최고 속도를 초과합니다.');
      if(e.atMax&&n('speed')>e.atMax&&Math.max(n('rated'),n('plan'),n('peak'))>=e.max)msg.push('최대 견인 시 속도를 초과합니다. 속도별 성능표를 대조하세요.');
      const limits=['rated','cable','gear'].map(n).filter(Boolean);
      const minimum=Math.min(...limits);
      if(e.max&&n('rated')>e.max)msg.push('운전점 허용값이 공개 최대 견인력을 초과합니다.');
      for(const [k,label] of [['plan','계산장력'],['stop','정지 설정'],['peak','기록장력']]){
        if(n(k)&&n(k)>=minimum)msg.push(label+'이 입력한 한계에 도달하거나 초과합니다.');
        else if(e.max&&n(k)>e.max)msg.push(label+'이 공개 최대 견인력을 초과합니다.');
      }
      if(n('stop')&&n('plan')>=n('stop'))msg.push('계산장력이 정지 설정 이상입니다.');
      if(n('stop')&&n('peak')>=n('stop'))msg.push('기록장력이 정지 설정 이상입니다. 정지 이력과 원인을 확인하세요.');
      if(msg.length)return '검토 보류 · '+msg.join(' ');
      if(e.kind==='mcm'&&(!n('lines')||!n('drums')))return '회선 수와 드럼 수를 확인하세요. 장력은 채널별로 대조합니다.';
      if(limits.length!==3||!n('plan')||!n('stop')||!n('speed')||!d.channel)return '비교 대기 · 채널과 속도, 허용값 3개, 계산장력, 정지 설정을 입력하세요.';
      return '입력한 세 한계 중 최솟값 '+minimum+' kN · 정지값 추천이나 작업 승인에 사용할 수 없습니다. 응답 지연·측압·곡률·반력을 별도로 검토하세요.';
    }
    if(e.kind==='reel'){
      if(n('diameter')&&(n('diameter')<1800||n('diameter')>e.flange))msg.push('측판 지름이 공개 범위를 벗어납니다.');
      if(n('payload')&&n('mass')>n('payload'))msg.push('총 적재물이 입력한 허용적재량을 초과합니다.');
    }
    if(e.points&&n('radius')>e.radius)msg.push('공개 주붐 최대반경을 초과합니다. 실제 구성과 작업범위도를 다시 확인하세요.');
    if(msg.length)return '검토 보류 · '+msg.join(' ');
    if(e.kind==='reel')return '측판·축 호환성, 총중량, 축하중과 고정 방법을 실차에서 확인하세요.';
    return e.points?'실제 하중 검토는 중량물 작업계획서에서 진행합니다.':'설치 가능 여부는 작업 구획도와 현장 실측으로 판단합니다.';
  }
  const eqGuide=e=>'<ol class="eq-guide">'+eqGuides[e.kind].map(line=>'<li>'+line+'</li>').join('')+'</ol>';
  const eqHint=e=>eqIsPull(e)?'같은 위치·같은 장력 기준으로 환산한 값만 비교합니다. 회선·채널별로 각각 인쇄하세요. 견인력은 인양용 하중이 아닙니다.':'현장 조건과 반입 장비가 일치하는지 원본을 확인하세요.';
  function updateEquipment(){
    const value=eqCheck(unit,eqRecords.get(eqKey(unit)));
    el('eq-status').textContent=value;
    el('eq-status').classList.toggle('warn',value.startsWith('검토 보류'));
  }
  function showEquipment(e){
    unit=e;eqOpened=true;
    shareField.hidden=true;shareFeedback.textContent='';
    const form=el('eq-form');
    el('eq-slots').hidden=e.kind!=='mcm';
    if(!eqRecords.has(eqKey(e)))eqRecords.set(eqKey(e),{});
    const d=eqRecords.get(eqKey(e));
    el('equipment').dataset.kind=e.kind;
    el('eq-switch').innerHTML=switches(equipmentKinds,e.kind,'data-eq-kind');
    el('eq-table').innerHTML=eqTable(e);
    el('eq-detail').innerHTML=eqDetail(e);
    el('eq-guide').innerHTML=eqGuide(e);
    el('eq-note').textContent=eqHint(e);
    el('eq-pull').hidden=!eqIsPull(e)||e.id==='hino';
    el('eq-apply').hidden=!e.points;
    el('eq-apply').textContent=e.points?e.name+' 형식만 작업계획서에 넣기':'';
    el('eq-form-title').textContent=e.name;
    form.innerHTML=eqFields(e).map(([k,label,hint,t])=>'<label class="df"><span>'+label+'</span><input autocomplete="off" data-record="'+k+'" id="eq-'+k+'" '+(t?'inputmode="decimal" maxlength="14"':'maxlength="80"')+' placeholder="'+hint+'" value="'+safe(d[k])+'"></label>').join('');
    updateEquipment();
  }
  el('eq-slot').onchange=()=>showEquipment(unit);
  el('eq-form').oninput=ev=>{
    const k=ev.target.dataset.record;
    if(!k)return;
    eqRecords.get(eqKey(unit))[k]=ev.target.value.trim();
    updateEquipment();
  };
  el('eq-reset').onclick=()=>{
    if(!window.confirm(unit.name+' 현재 확인표만 비울까요?'))return;
    eqRecords.delete(eqKey(unit));showEquipment(unit);
  };
  el('equipment').addEventListener('click',ev=>{
    const pick=ev.target.closest('[data-eq-id],[data-eq-kind]');
    if(!pick)return;
    const id=pick.dataset.eqId,kind=pick.dataset.eqKind;
    const next=id?eqById(id):equipmentList.find(e=>e.kind===kind);
    if(next===unit||!next)return;
    showEquipment(next);
    el('equipment').querySelector(id?'[data-eq-id="'+id+'"]':'[data-eq-kind="'+kind+'"]').focus({preventScroll:true});
  });
  function printEquipment(){
    const e=unit,d=eqRecords.get(eqKey(e));
    printOnly('<article class="eq-paper"><h1>반입 장비 제원 확인표<small>'+equipmentKinds[e.kind]+(e.kind==='mcm'?' 기록 '+el('eq-slot').value:'')+' · 작업 승인용 아님</small></h1>'+eqDetail(e,true)+
      '<h3>반입 장비 및 현장 기록</h3><p>'+eqHint(e)+'</p><dl>'+eqFields(e).map(([k,title])=>'<div><dt>'+title+'</dt><dd>'+safe(d[k]||'　')+'</dd></div>').join('')+'</dl><p class="eq-note">'+safe(eqCheck(e,d))+'</p><h3>반입·작업 전 확인</h3>'+eqGuide(e)+'</article>','반입 장비 제원 확인표 · '+e.name);
  }
  el('eq-print').onclick=printEquipment;
  const machineName=e=>'카고크레인 · '+e.name;
  const matchedCrane=()=>eqCranes.find(e=>machineName(e)===state().machine);
  const equipmentKeys=['machine','crane','support','hook','extra','boom','chartRadius','capacity','chartOk','chart','ground','conditions','dynamic','license','driver','inspection','insurance','safety','wind','attachments'];
  function clearEquipment(){
    for(const key of equipmentKeys){delete state()[key];draft().pending.delete(key);}
  }
  function applyCrane(e){
    readPlan();
    if(matchedCrane()===e)return true;
    if(equipmentKeys.some(k=>state()[k]&&!draft().pending.has(k))&&!window.confirm('현재 품목의 장비·훅·공제량·제원표·지반·운전원·검사 및 첨부 기록과 추가 검토 결과를 비우고 형식을 바꿀까요? 공사 정보와 인양 동선은 유지합니다.'))return false;
    clearEquipment();
    if(e)state().machine=machineName(e);
    draft().touched=true;renderPlan();
    return true;
  }
  function cranePicker(){
    const c=matchedCrane();
    return '<div class="lp-real"><div class="lp-library"><label>실제 장비 형식<select id="lp-real"><option value="">직접 입력 · 장비 선택 해제</option>'+
      eqCranes.map(e=>'<option value="'+e.id+'"'+(e===c?' selected':'')+'>'+e.name+'</option>').join('')+'</select></label><a href="#equipment" id="lp-compare" data-open-eq="'+(c?.id||'ks1256')+'">장비 제원 비교 ↗</a></div>'+
      (c?'<div class="lp-points">'+c.points.map(([r,w])=>'<span>'+r+' m <b>'+fmt(w)+' kg</b></span>').join('')+'</div><p>공개 대표 하중능력입니다. 실제 정격총하중은 반입 장비의 하중표에서 확인하세요. '+eqSource(c.src)+'</p>':'')+'</div>';
  }
  function setCraneFocus(){
    el('lp-real').focus({preventScroll:true});
    el('lp-real').scrollIntoView({block:'center',behavior:'instant'});
  }
  form.addEventListener('change',ev=>{
    if(ev.target.id==='lp-real'){
      if(!applyCrane(eqById(ev.target.value)))ev.target.value=matchedCrane()?.id||'';
      setCraneFocus();
    }
  });
  el('eq-apply').onclick=()=>{
    if(!unit.points)return;
    eqChosen=unit.id;
    location.hash='planner';
  };
  document.addEventListener('click',ev=>{
    const a=ev.target.closest('a[data-open-eq]');
    if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    const e=eqById(a.dataset.openEq);
    if(e)showEquipment(e);
  });
  // Horizontal conduit model. One monitored pull, one common pulling head. Force in kN.
  const cablePlan=(()=>{
    const $=k=>el('cp-'+k), box=$('form'), out=$('out');
    const catalog=[...cables.map(([t,s,m],i)=>[t+' '+s,m,[53,53,35,37,52,54,36,38][i]]),
      ['TR CNCE-W 200㎟ 구리',3.78,45],['TR CNCE-W/AL 240㎟ 알루미늄',2.58,46],['TR CNCE-W 600㎟ 구리',9.46,62]];
    const machines=[...equipmentList.filter(e=>eqIsPull(e)&&e.id!=='hino'),{id:'manual',kind:'truck',name:'반입 윈치차 직접 입력'}];
    const equipment=()=>machines.find(o=>o.id===data.equip);
    const names=Object.fromEntries(machines.map(e=>[e.id,e.name]));
    const specs=Object.fromEntries(catalog.map(([s],i)=>['c'+i,s]));
    const hand={one:'단심 1가닥',three:'동일 단심 3가닥 · 한 관'};
    const placements={north:'위쪽 차로',south:'아래쪽 차로'};
    const directions={ab:'정방향',ba:'역방향'};
    const profiles={flat:'수평 관로',other:'경사·수직·복합 경로'};
    const blank={site:'',day:'',who:'',name:'',spec:'c0',mass:'5.63',od:'53',duct:'175',group:'one',mu:'0.3',init:'0.5',dir:'ab',profile:'flat',inlet:'',from:'',to:'',equip:'cw1',speed:'10',serial:'',rated:'',gear:'',cable:'',press:'',minR:'',stop:'',extra:'',proof:'',other:'',total:'',channel:'',circuits:'1',test:'',feeder:'north',puller:'south',feedGap:'',pullGap:'',traffic:'',guard:'',driver:'',manager:'',contact:'',mode:'eye',confirmed:'',reference:'',real:'',route:[]};
    const bend=(at,angle,r,side)=>({at,angle,r,side});
    const span=(length,...bends)=>({length,bends});
    function preset(which){
      const data={...blank,route:[span('120',bend('70','90','5','r'))]};
      if(which==='line')data.route=[span('100')];
      if(which==='multi')data.route=[span('80',bend('25','45','8','r')),span('70',bend('32','60','6','l'))];
      if(which==='mcm')Object.assign(data,{equip:'mcm',group:'three',route:[span('130',bend('55','45','8','l'),bend('92','45','8','r'))]});
      return data;
    }
    let data=preset('bend'),dirty=false;
    const q=v=>inputNum(v,true),num=v=>inputNum(v),g=.00980665;
    const show=n=>Number.isFinite(n)?n!==0&&n<.001?'<0.001':fmt(n):'—';
    const val=n=>safe(show(n));
    const idName=i=>String.fromCharCode(65+i);
    const titleSpan=i=>idName(i)+'–'+idName(i+1);
    const labelEnd=(d,rev)=>rev?idName(d.route.length)+' → A':'A → '+idName(d.route.length);
    function calculate(d){
      const count=d.group==='three'?3:1,M=num(d.mass),D=num(d.duct),dia=num(d.od),mu=num(d.mu),init=q(d.init);
      if(d.profile!=='flat')return {error:'경사·수직 굴곡은 높이차와 진행 방향을 반영한 별도 계산이 필요합니다.'};
      if(!M||!D||!dia||!mu||init===null)return {error:'중량·내경·외경·마찰계수는 양수, 시작장력은 0 이상으로 입력하세요. 소수점 아래 4자리까지 지원합니다.'};
      const ratio=D/dia;
      if(ratio<=(count===1?1:1+2/Math.sqrt(3)))return {error:'관로 내경에 비해 케이블이 큽니다. 케이블 외경과 관로 유효 내경을 확인하세요.'};
      const tri=count===3&&ratio<2.5,x=dia/(D-dia);
      const k=count===1?1:tri?1/Math.sqrt(1-x*x):1+4*x*x/3;
      const coeff=count===1?1:tri?k/2:(3*k-2)/3;
      const W=count*M*g;
      const parts=[],bounds=[{x:0,y:0}],points=[{x:0,y:0}],marks=[];
      let distance=0,heading=0,bends=0;
      function append(i,len,rad=0,r=0,order=0){
        if(len<=0)return;
        const a=points.at(-1),t=heading;
        const point=s=>rad?{x:a.x+r*Math.sign(rad)*(Math.sin(t+s)-Math.sin(t)),y:a.y+r*Math.sign(rad)*(Math.cos(t)-Math.cos(t+s))}:{x:a.x+len*Math.cos(t),y:a.y+len*Math.sin(t)};
        if(rad){
          bends++;
          const steps=Math.ceil(Math.abs(rad)*20);
          for(let j=1;j<=steps;j++)points.push(point(rad*j/steps));
          marks.push({...point(rad/2),i:bends});
          heading+=rad;
        }else points.push(point(0));
        parts.push({i,len,rad,r,order,tag:rad?'G'+bends:'직선'});
      }
      for(const [i,s] of d.route.entries()){
        const L=num(s.length),prefix=titleSpan(i)+' 구간 ';
        if(!L)return {error:prefix+'중심선 길이를 양수로 입력하세요.'};
        let last=0;
        for(const [j,b] of s.bends.entries()){
          const a=num(b.angle),R=num(b.r),at=q(b.at),where=prefix+'굴곡 '+(j+1);
          if(!a||a>180||!R||at===null)return {error:where+'의 시작 거리(0 이상), 각도(0 초과~180°), 반경(양수)을 확인하세요.'};
          const rad=a*Math.PI/180,arc=R*rad;
          if(at+1e-9<last)return {error:where+'이 앞 굴곡과 겹칩니다. 시작점은 '+val(last)+' m 이후입니다.'};
          if(at+arc>L+1e-9)return {error:where+'의 끝이 '+val(at+arc)+' m로 구간 길이 '+val(L)+' m를 넘습니다.'};
          append(i,at-last);
          append(i,arc,b.side==='r'?rad:-rad,R,j+1);
          last=at+arc;
        }
        append(i,L-last);
        distance+=L;
        bounds.push(points.at(-1));
      }
      function trace(rev){
        let t=init,peak=0,worst='',st=0;
        const rows=[];
        for(const p of (rev?[...parts].reverse():parts)){
          const z=k*mu*Math.abs(p.rad),entry=t;
          t=p.r?t*Math.cosh(z)+Math.hypot(t,W*p.r)*Math.sinh(z):t+k*mu*W*p.len;
          const pressure=p.r?coeff*t/p.r:0;
          if(!Number.isFinite(t)||!Number.isFinite(pressure)||t>1e8||pressure>1e8)return null;
          if(pressure>peak){peak=pressure;worst=p.tag;}
          st+=p.len;
          rows.push({...p,entry,t,pressure,st});
        }
        return {rows,peak,worst,t,rev};
      }
      const ab=trace(false),ba=trace(true);
      if(!ab||!ba)return {error:'계산 범위를 벗어났습니다. 단위·마찰계수·굴곡 입력을 다시 확인하세요.'};
      return {k,ratio,W,count,coeff,tri,ab,ba,bends,bounds,points,marks,distance,active:d.dir==='ba'?ba:ab,
        min:bends?Math.min(...parts.filter(p=>p.r).map(p=>p.r)):null,
        pattern:count===1?'단일':tri?'삼각 예상':'요람 예상'};
    }
    const pLimit=(x,u)=>x==null?'미확인':val(x)+' '+u;
    function evaluatePull(d,c,e){
      const over=[],pending=[],checks=[],info=[];
      const {t,peak}=c.active,extra=q(d.extra),need=extra===null?null:t+extra;
      const rpm=num(d.speed),rated=num(d.rated),cable=num(d.cable),gear=num(d.gear),side=num(d.press),minR=num(d.minR),stop=num(d.stop);
      const mcm=e.id==='mcm',two=mcm&&d.circuits==='2';
      const other=num(d.other),total=num(d.total);
      function compare(label,demand,limit,u='kN',min=false){
        const hit=demand!==null&&limit!==null;
        const bad=hit&&(min?demand<limit:demand>=limit);
        if(bad)over.push(label+(min?' 미달':' 한계 도달·초과'));
        if(limit==null)pending.push(label);
        checks.push({label,demand,limit,u,bad,hit,min});
      }
      compare('케이블·인입구',t,cable);
      if(c.bends){compare('굴곡 측압',peak,side,'kN/m');compare('최소 곡률반경',c.min,minR,'m',true);}
      compare('로프·연결구',need,gear);
      compare(mcm?'채널 견인력':'운전점 견인력',need,rated);
      compare('정지 설정',need,stop);
      if(need===null)pending.push('출구 추가 저항');
      if(!rpm)pending.push('계획 속도');
      if(!num(d.feedGap)||!num(d.pullGap)||!d.traffic||!d.guard)pending.push('차량 이격·통제·고정');
      if(!d.contact)pending.push('정지 신호·통신');
      if(!d.from||!d.to)pending.push('맨홀 위치');
      if(mcm&&!d.channel)pending.push('인입점·채널');
      if(two){
        compare('동시 운전 합계',need!==null&&other?need+other:null,total);
        if(!other)pending.push('다른 회선 소요력');
        if(d.confirmed!=='shared')pending.push('두 회선의 동일 기준 합산 가능 여부');
      }
      if(!d.test)pending.push('정지시험·교정');
      if(!d.proof||!d.serial)pending.push('실장비 번호·성능표 근거');
      if(!d.reference||!d.inlet)pending.push('케이블·관로·인입 조건 근거');
      if(d.spec==='custom'&&!d.name)pending.push('케이블 규격명');
      if(d.real!=='yes')pending.push('예시값·현장 조건 대조');
      if(c.count===3&&c.ratio>=2.6&&c.ratio<=2.9)pending.push('D/d 끼임 위험 구간 · 별도 검토');
      if(c.count===3)info.push('동일 규격 3가닥을 한 관에 함께 당기는 조건입니다. 배열·관 여유·끼임과 가닥별 하중 분배를 별도 확인하세요.');
      const floor=need??t;
      function screen(machine,actual){
        if(machine.speed&&rpm>machine.speed)return '최고 속도 초과';
        if(machine.max&&floor>=machine.max)return '공개 최대력 도달·초과';
        if(machine.atMax&&rpm>machine.atMax&&(actual?Math.max(floor,rated,stop):floor)>=machine.max)return '최대력 운전 속도 초과';
        if(actual&&machine.max&&rated>machine.max)return '운전점 입력이 공개 최대력 초과';
        return '';
      }
      const spec=screen(e,true);
      if(spec)over.push(spec);
      if(extra===null){
        if(rated&&t>=rated)over.push('출구 장력만으로 운전 한계 도달');
        if(gear&&t>=gear)over.push('출구 장력만으로 연결구 한계 도달');
        if(stop&&t>=stop)over.push('출구 장력만으로 정지 설정 도달');
      }
      if(c.count===3&&c.ratio>=2.4&&c.ratio<=3.2)info.push('관 내경·실측 외경 비와 굴곡부 편평도를 확인하세요. 제조사 지침 그림 7-16에서 D/d 2.6~2.9는 끼임 위험이 큰 구간입니다.');
      const envelope=Math.min(rated??Infinity,gear??Infinity,cable??Infinity,e.max??Infinity,c.bends&&side?side*c.min/c.coeff:Infinity);
      if(stop&&stop>=envelope)over.push('정지 설정이 장비·용구·케이블 또는 측압 환산 한계 이상');
      if(two&&stop&&other&&total&&stop+other>=total)over.push('정지 설정과 타 회선 소요력의 합이 동시 한계 이상');
      if(two)info.push('다른 회선은 별도 계획서에서 검토하세요. 제조사가 허용한 동시 운전 합산 기준만 대조합니다.');
      if(mcm)info.push('자동 속도 제어와 초과장력 정지시험을 구분합니다. 개별 가닥 센서에 묶음 장력을 적용하지 마세요.');
      const candidates=machines.map(m=>({id:m.id,reason:screen(m,false)}));
      return {checks,over,pending,info,candidates,need,extra,stop,envelope,level:over.length?'bad':pending.length?'wait':'ok',
        title:over.length?'검토 보류':pending.length?'추가 확인 필요':'입력 범위 내 · 승인 별도'};
    }
    const select=(k,label,list,wide=1)=>'<label class="cp-w'+wide+'"><span>'+label+'</span><select id="cp-'+k+'" data-k="'+k+'">'+options(list,data[k])+'</select></label>';
    const entry=(k,label,hint='',wide=1,number=false)=>'<label class="cp-w'+wide+'"><span>'+label+'</span><input id="cp-'+k+'" data-k="'+k+'" value="'+safe(data[k])+'" placeholder="'+safe(hint)+'" autocomplete="off" '+(number?'inputmode="decimal" maxlength="14"':'maxlength="100"')+'></label>';
    const number=(k,label,hint='확인값')=>entry(k,label,hint,1,true);
    const section=(i,h,html,tip='')=>'<section class="df-sec"><h3><small>'+i+'</small>'+h+'</h3><div class="cp-grid">'+html+'</div>'+(tip?'<p>'+tip+'</p>':'')+'</section>';
    function routeFields(){
      let count=0;
      const total=data.route.reduce((a,b)=>a+b.bends.length,0);
      const route=data.route.map((s,i)=>{
        const edit=(k,v,caption,j=-1)=>'<label><span>'+caption+'</span><input data-pos="'+i+','+j+','+k+'" aria-label="'+titleSpan(i)+' '+(j<0?'':'굴곡 '+(j+1)+' ')+caption+'" inputmode="decimal" maxlength="14" value="'+safe(v)+'"></label>';
        const btn=(key,i,j,label,title,disabled=false)=>'<button type="button" class="button" data-act="'+key+'" data-i="'+i+'" data-j="'+j+'" aria-label="'+titleSpan(i)+' '+title+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
        return '<div class="cp-span"><div class="cp-dist"><b>'+titleSpan(i)+'</b>'+edit('length',s.length,'맨홀 간 거리 (m)')+
          btn('curve',i,0,'＋ 굴곡','굴곡 추가',total>=12)+btn('delSpan',i,0,'삭제','구간 삭제',data.route.length===1)+'</div>'+
          s.bends.map((b,j)=>'<div class="cp-bend"><b>G'+(++count)+'</b>'+edit('at',b.at,'시작 (m)',j)+edit('angle',b.angle,'굴곡각 (°)',j)+edit('r',b.r,'반경 (m)',j)+
            '<label><span>방향</span><select data-pos="'+i+','+j+',side" aria-label="'+titleSpan(i)+' 굴곡 '+(j+1)+' 방향">'+options({l:'좌',r:'우'},b.side)+'</select></label>'+
            btn('del',i,j,'×','굴곡 '+(j+1)+' 삭제')+'</div>').join('')+'</div>';
      }).join('');
      return '<section class="df-sec"><h3><small>02</small>맨홀·굴곡 경로 <button type="button" class="button" data-act="add" '+(data.route.length>=8?'disabled':'')+'>＋ 맨홀 구간</button></h3>'+
        '<p>각 구간의 거리에는 곡선 길이를 포함합니다. 시작은 해당 구간 첫 맨홀부터 잰 관로 거리입니다. A부터 순서대로 적고 역방향도 같은 좌표를 씁니다.</p>'+route+
        '<div class="cp-grid">'+select('dir','포설 방향',{ab:labelEnd(data,false)+' 정방향',ba:labelEnd(data,true)+' 역방향'},2)+select('profile','경로 유형',profiles,2)+'</div>'+
        '<p id="cp-route-note"></p></section>';
    }
    function renderInputs(){
      const mcm=data.equip==='mcm',two=mcm&&data.circuits==='2';
      box.innerHTML=section('01','케이블·관로 조건',
        select('spec','케이블 규격',{...specs,custom:'직접 입력'},3)+select('group','한 관에 인입',hand)+
        (data.spec==='custom'?entry('name','규격명','제작사 · 규격',4):'')+
        number('mass','1가닥 kg/m')+number('od','외경 d (mm)')+number('duct','관 내경 D (mm)')+number('mu','동마찰계수 μ')+
        number('init','시작장력 (kN)','드럼 저항 포함')+select('mode','인입 방식',{eye:'풀링아이',grip:'케이블 그립',other:'별도 지정 방식'})+
        entry('inlet','인입 조건 근거','윤활·시작장력·결속 방식',2),
        '자재표의 무거운 쪽 중량과 큰 외경을 불러옵니다. 실제 규격으로 바꾸세요. 시작장력은 묶음 전체 기준입니다. <a href="#materials">자재표 보기</a>')+
        routeFields()+
        section('03','장비와 운전 조건',
          select('equip','윈치·풀링 차량·MCM',names,3)+number('speed','속도 (m/min)')+
          '<div class="cp-w4 cp-model" id="cp-model"></div>'+
          (mcm?select('circuits','동시 운전',{'1':'1회선','2':'2회선'},2)+entry('channel','검토 회선·측정 채널','묶음 전체 장력 기준',2):'')+
          number('extra','추가 저항 (kN)','없으면 0')+number('rated',mcm?'채널 허용 (kN)':'운전점 허용 (kN)')+number('gear','연결계 허용 (kN)')+number('stop','정지 설정 (kN)')+
          (two?number('other','타 회선 (kN)')+number('total','동시 한계 (kN)')+select('confirmed','제조사 동시 운전 기준',{'':'확인 전',shared:'같은 기준으로 합산 가능'},2):'')+
          entry('serial','장비 형식·번호','명판 및 등록번호',2)+entry('proof','허용 견인력 근거','제원표 쪽·속도·권취층',2)+
          entry('test','장력계 교정·비상정지 시험 기록','시험일 · 설정 근거 · 결과',4),
          '추가 저항은 출구 이후 로프·활차 등의 손실을 견인점 기준으로 환산한 값입니다. 운전점 허용과 로프·연결구의 유효 한계를 같은 기준으로 입력하세요.'+
          (mcm?' 2회선은 다른 회선의 별도 계산 결과를 사용합니다.':'')+' <button type="button" class="button" data-act="import">반입 확인표에서 가져오기</button>')+
        section('04','케이블 허용값과 시공 조건',
          number('cable','허용장력 (kN)')+number('press','측압 (kN/m)')+number('minR','최소 반경 (m)')+
          select('real','현장값 대조',{'':'미확인',yes:'대조 완료'})+
          entry('reference','케이블·인입구·관로 검토 근거','규격·조수별 허용표, 측압, 시공 중 최소 반경, 관로 여유·끼임',4),
          '해당 조수·체결법의 케이블 및 인입구 허용값 중 작은 값을 씁니다. 1 kN ≈ 101.97 kgf입니다. 조건을 바꾸면 대조 상태가 초기화됩니다.')+
        section('05','차량 배치와 안전조치',
          entry('from','A 맨홀','번호·위치',2)+entry('to',idName(data.route.length)+' 맨홀','번호·위치',2)+
          select('feeder','드럼 위치',placements)+number('feedGap','드럼 이격 (m)','실측')+select('puller','견인장비 위치',placements)+number('pullGap','견인 이격 (m)','실측')+
          entry('traffic','차로·보행자 동선·유도자','통제선·우회로와 유도 위치',2)+entry('guard','장비 지지·고정과 출입 통제','지반·지지구·반력·활차 구획',2)+
          entry('site','공사명·작업 구간','현장명',2)+entry('day','작업일','연월일')+entry('who','작성·확인','담당자')+
          entry('driver','운전원','성명')+entry('manager','작업지휘자','성명')+entry('contact','정지 신호·통신·재개 절차','채널·연락·재승인',2),
          '배치도 위·아래는 작업구획의 상대 위치입니다. 맨홀과 차량 사이 이격은 실측해 기재하고 실제 평면도를 첨부하세요.');
      $('model').innerHTML='<a href="#equipment" data-open-eq="'+data.equip+'">제원·반입 확인표 ↗</a>　'+
        (equipment().max?'공개 최대 '+val(equipment().max)+' kN':'해당 속도의 허용 견인력표 필요')+
        (equipment().speed?' · 최고 '+val(equipment().speed)+' m/min':'')+(equipment().atMax?' · 최대력 시 '+val(equipment().atMax)+' m/min':'')+
        (mcm?' · '+el('eq-slot').selectedOptions[0].textContent:'');
      if(data.equip==='manual'){
        $('model').textContent='반입 장비번호·형식과 해당 속도·권취층의 허용 견인력을 입력하세요.';
        box.querySelector('[data-act="import"]').hidden=true;
      }
      update();
    }
    function planArt(d,c,e){
      const rev=c.active.rev,last=idName(d.route.length),mcm=e.id==='mcm',stations=c.bounds;
      const rect=(x,y,w,h,fill,r=3,line='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+line+'"/>';
      const dot=(x,y,r,fill,stroke='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
      const tx=(x,y,v,color='#143552',size=14,align='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="700" text-anchor="'+align+'" fill="'+color+'">'+safe(v)+'</text>';
      const line=(path,col,w,dash='')=>'<path d="'+path+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
      const pts=c.points,xx=pts.map(a=>a.x),yy=pts.map(a=>a.y),left=Math.min(...xx),top=Math.min(...yy);
      const dx=Math.max(...xx)-left,dy=Math.max(...yy)-top,scale=Math.min(520/(dx||1e-8),110/(dy||1e-8));
      const cv=p=>[320+(p.x-left-dx/2)*scale,90+(p.y-top-dy/2)*scale];
      const path='M'+pts.map(p=>cv(p).join(',')).join('L');
      let art=rect(1,1,638,178,'#f6f9fd',6,'#c8d6e6')+tx(13,20,'관로 평면  /  '+labelEnd(d,rev),'#245c98',14,'start')+tx(627,20,'총 '+show(c.distance)+' m  ·  굴곡 '+c.bends+'곳','#48637a',13,'end');
      for(let x=20;x<640;x+=30)art+=line('M'+x+' 29v134','#e7eef6',1);
      for(let y=30;y<=160;y+=26)art+=line('M15 '+y+'h610','#e7eef6',1);
      art+=line(path,'#b9cfe6',11)+line(path,'#1465a4',4);
      let along=0,next=c.distance*.18;
      for(let i=1;i<pts.length;i++){
        const a=pts[i-1],b=pts[i],length=Math.hypot(b.x-a.x,b.y-a.y);
        while(next<along+length&&length>0){
          const f=(next-along)/length,[x,y]=cv({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f});
          art+='<path transform="translate('+x+' '+y+') rotate('+(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+(rev?180:0))+')" d="M-6 -6L6 0L-6 6" fill="#1061a1" stroke="#fff" stroke-width="1.2"/>';
          next+=c.distance*.32;
        }
        along+=length;
      }
      const taken=stations.map(cv);
      for(const mark of c.marks){
        const [x,y]=cv(mark),worst=c.active.worst==='G'+mark.i,col=worst?'#bf410c':'#78519e';
        let place;
        for(const oy of [-21,21,-42,42,0])for(const ox of [0,-32,32,-64,64]){
          if(!place&&Math.abs(ox)+Math.abs(oy)>10&&y+oy>=32&&y+oy<=165&&x+ox>=23&&x+ox<=617&&taken.every(([a,b])=>Math.abs(x+ox-a)>32||Math.abs(y+oy-b)>19))place=[x+ox,y+oy];
        }
        art+=dot(x,y,5,col,'white',1.5);
        if(place){const [a,b]=place;taken.push(place);art+=line('M'+x+' '+y+'L'+a+' '+b,col,1.2)+rect(a-15,b-9,30,18,col,5)+tx(a,b+4,'G'+mark.i,'white',12);}
      }
      stations.forEach((p,i)=>{
        const [x,y]=cv(p),fill=(i===0?!rev:i===stations.length-1?rev:null);
        art+=dot(x,y,12,fill===null?'#45637d':fill?'#036e76':'#a43e0e','white',2)+tx(x,y+4.5,idName(i),'white',14);
      });
      const upper=art;
      art+=tx(12,199,'양 끝 작업구획  /  축척 없음','#1c4264',14,'start')+tx(628,199,'견인 중 맨홀 내부·반동 구역 출입 금지','#ae330f',13,'end');
      const cone=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M-6 5L-1 -7H1L6 5Z" fill="#e85c06"/>'+rect(-3,-2,6,3,'white',0)+rect(-7,5,14,3,'#95431b',1)+'</g>';
      function block(x,isFeed,letter,flip){
        const color=isFeed?'#036e76':'#a7450b',y=d[isFeed?'feeder':'puller']==='north'?260:316;
        const gap=d[isFeed?'feedGap':'pullGap'],gapText=num(gap)?show(num(gap))+' m':'실측 전';
        const label=isFeed?'드럼 선출':mcm?'MCM 견인':e.kind==='truck'?'풀링 차량':'윈치·풀러';
        let a=rect(x,207,312,176,'#fff',5,'#c2d1df')+rect(x+1,208,310,24,isFeed?'#e2f4f5':'#fff0df')+
          tx(x+12,225,letter+' 맨홀 · '+label,color,14,'start')+tx(x+302,225,'이격 '+gapText,color,13,'end');
        a+='<g transform="translate('+(flip?x+312:x)+' 0) scale('+(flip?-1:1)+' 1)">'+rect(6,235,300,106,'#e8edf2')+
          line('M14 288H298','#fff',3,'13 8')+rect(14,y-23,281,46,isFeed?'#c5e6e8':'#ffdfbc',4,color);
        a+=line('M130 '+y+'H274',color,3);
        for(const i of [18,170,224,291])a+=cone(i,y-20)+cone(i,y+19);
        a+=rect(247,y-20,40,40,'#eef3fa',2,'#798ea3')+dot(267,y,16,'#55687b','#263e52',2)+dot(267,y,11,'#102c40');
        a+=rect(233,y-8,9,16,'#dba033',2,'#7d4c13')+dot(237.5,y,3,'#fff');
        a+='<g transform="translate(0 '+y+')">';
        const wheels=(p)=>rect(p,-20,15,7,'#283f54')+rect(p,13,15,7,'#283f54');
        if(!isFeed&&(e.kind==='truck'||mcm)){
          a+=wheels(40)+wheels(115)+wheels(135)+rect(34,-16,125,32,'#556e83',4)+rect(29,-17,32,34,mcm?'#7853ab':'#da6a1c',5)+rect(34,-13,8,26,'#d9edff',2)+rect(46,-11,10,22,'#eef4f9',1);
          a+=rect(66,-14,89,28,'#f8fbff',2);
          for(const u of [76,144])a+=line('M'+u+' -20v40','#3e4d60',3)+rect(u-5,-22,10,5,'#0c3654',1)+rect(u-5,17,10,5,'#0c3654',1);
        }else a+=wheels(68)+wheels(136)+rect(38,-15,119,30,'#445e73',4)+rect(42,-12,111,24,'#fff',3);
        if(isFeed){
          const n=mcm&&d.circuits==='2'?c.count*2:c.count;
          for(let i=0;i<n;i++){
            const w=99/n,u=48+i*w;
            const size=Math.min(w-2,51),v=u+(w-size)/2;
            a+=rect(v,-14,size,28,'#9f4e18',3)+rect(v+3,-12,size-6,24,'#3a6679',1)+rect(v,-16,3,32,'#c77735',1)+rect(v+size-3,-16,3,32,'#c77735',1);
            for(let t=5;t<size-3;t+=4)a+=line('M'+(v+t)+' -11v22','#b3d8e6',1.4);
          }
        }else{
          for(const u of (mcm?[83,111,139]:[93,130]))a+=dot(u,0,12,mcm?'#7d58a5':'#df731e','#613819',1.5)+dot(u,0,6,'#f4f7fc')+dot(u,0,3,'#4a5361');
        }
        a+='</g><path transform="translate(199 '+y+') rotate('+(isFeed?0:180)+')" d="M-8 -6L6 0L-8 6Z" fill="'+color+'"/></g>';
        return a+tx(x+156,358,(isFeed?'선출대·제동·드럼 고정':'장력계·활차·장비 고정')+'  /  '+placements[d[isFeed?'feeder':'puller']],color,13)+
          tx(x+156,376,isFeed?'드럼 회전부 접근 통제':'무전·비상정지 시험 후 작업','#445c73',13);
      }
      const start=block(2,!rev,'A',false),end=block(326,rev,last,true);
      art+=start+end;
      const mobile='<div class="cp-mobile" aria-hidden="true"><svg viewBox="0 0 640 180">'+upper+'</svg><strong>양 끝 작업구획 · 축척 없음</strong><svg viewBox="0 204 317 183">'+start+'</svg><svg viewBox="323 204 317 183">'+end+'</svg><b>견인 중 맨홀 내부·반동 구역 출입 금지</b></div>';
      return '<figure class="cp-figure"><svg class="cp-full" role="img" aria-label="맨홀 경로와 선출 및 견인 장비 배치 개념도" viewBox="0 0 640 386" xmlns="http://www.w3.org/2000/svg">'+art+'</svg>'+mobile+'<figcaption>'+
        (d.from?'A '+safe(d.from)+'　':'')+(d.to?last+' '+safe(d.to)+'　':'')+(c.bends?'주황 G는 최대 측압 굴곡입니다. ':'')+'경로는 입력 순서·좌우 방향을 반영합니다. 차량·표지 위치와 수량은 예시입니다. 실제 도로 폭·이격·회전 궤적은 별도 검토하세요.</figcaption></figure>';
    }
    function profileGraph(d,c){
      const a=c.active,cap=num(d.cable);
      const right=620,w=556,x=s=>64+w*s/c.distance,top=a.t*1.16;
      const y=t=>112-80*t/top;
      const txt=(x,y,text,col='#415875',anchor='middle',size=12)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-weight="650" fill="'+col+'" font-size="'+size+'">'+safe(text)+'</text>';
      // Sample the same segment model at intermediate chainages so bends show their actual rise.
      let shape='M64 '+y(q(d.init)),bg='',labels='',prev=-50;
      for(const p of a.rows){
        const pos=p.st-p.len;
        if(p.r){
          const u=x(pos),end=x(p.st);
          bg+='<rect x="'+u+'" width="'+Math.max(.9,end-u)+'" y="29" height="83" fill="'+(p.tag===a.worst?'#ffe0ca':'#ede7fa')+'"/>';
          if((u+end)/2-prev>=35||p.tag===a.worst){
            if(p.tag===a.worst||(a.rows.every(v=>v.tag!==a.worst||Math.abs(x(v.st-v.len/2)-(u+end)/2)>34))){
              labels+=txt((u+end)/2,22,p.tag,p.tag===a.worst?'#a7450b':'#6942a3');prev=(u+end)/2;
            }
          }
          for(let i=1;i<=16;i++){
            const v=c.k*num(d.mu)*Math.abs(p.rad)*i/16;
            shape+='L'+x(pos+p.len*i/16)+' '+y(p.entry*Math.cosh(v)+Math.hypot(p.entry,c.W*p.r)*Math.sinh(v));
          }
        }else shape+='L'+x(p.st)+' '+y(p.t);
      }
      let axis='';
      for(let i=0;i<=2;i++){
        const T=a.t*i/2;
        axis+='<path d="M64 '+y(T)+'H620" stroke="#c5d6e3" stroke-dasharray="3 3"/>'+txt(58,y(T)+4,show(T),'#43546a','end');
      }
      for(let i=0;i<=4;i++)axis+=txt(64+w*i/4,129,show(c.distance*i/4),'#43546a',i===4?'end':i?'middle':'start');
      const limit=cap&&cap<=top?'<path d="M64 '+y(cap)+'H620" stroke="#b82419" stroke-width="2" stroke-dasharray="6 4"/>':'';
      return '<figure class="cp-chart"><svg viewBox="0 0 640 138" role="img" aria-label="선출점부터의 거리별 포설장력 변화">'+
        txt(6,15,'kN','#1c5082','start',13)+bg+axis+labels+'<path d="'+shape+'V112H64Z" fill="#1375bf" opacity=".1"/><path d="'+shape+'" stroke="#105e9c" stroke-width="3" fill="none"/>'+limit+
        '<circle cx="'+right+'" cy="'+y(a.t)+'" r="4" fill="#0f528c"/>'+txt(635,129,'m','#144774','end')+'</svg><figcaption>선출점부터의 누적 거리 · 파랑은 장력'+(c.bends?', 음영은 굴곡 구간':'')+(limit?', 빨간 점선은 케이블·인입구 한계':'')+'</figcaption></figure>';
    }
    const guide='https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf?context=bWFzdGVyfGluc3RhbGxhdGlvbi1tYW51YWxzfDUyNjUxMjd8YXBwbGljYXRpb24vcGRmfGluc3RhbGxhdGlvbi1tYW51YWxzL2hjNS9oY2QvODg4NzY3NjA3NjA2Mi5wZGZ8ZWQ4NzVkYjliNjZmZmQ5MDM5ODkxNzRiOGQ2MzE0NTA0ODk2ZDEwZGI3YzAxYTU4MzE1MmI2NWI1ZWIzOGQyMQ#page=133';
    const guideLink='<a href="'+guide+'" target="_blank" rel="noopener noreferrer">Southwire 전력케이블 시공 지침 7장 ↗</a>';
    $('method').innerHTML='<p>수평 관로를 일정하게 당기는 경우만 계산합니다. 각 구간 출구장력을 다음 구간의 시작장력으로 넘깁니다. 중간 맨홀에서 장력을 초기화하지 않습니다. 끊어서 포설하거나 중간 추진기를 쓰는 경우 별도 계산합니다.</p>'+
      '<p><b>중량·배열</b>　W = 가닥 수 × 가닥당 kg/m × 0.00980665 kN/m. 관 내경 D, 외경 d, x = d/(D−d). 한 가닥은 k = 1입니다. 같은 단심 세 가닥은 D/d &lt; 2.5에서 삼각 배열 k = 1/√(1−x²), 그 외는 요람 배열 k = 1+4x²/3을 가정합니다. 실제 배열과 끼임 위험은 별도로 확인합니다.</p>'+
      '<p><b>장력</b>　직선은 T₂ = T₁ + kμWL, 수평 굴곡은 T₂ = T₁ cosh(kμθ) + √(T₁² + (WR)²) sinh(kμθ)입니다. θ는 굴곡각의 절댓값을 라디안으로 바꾼 값입니다. 호 길이 Rθ만큼 직선 길이를 줄입니다.</p>'+
      '<p><b>측압</b>　굴곡 출구의 장력을 씁니다. 한 가닥은 T₂/R, 삼각은 kT₂/(2R), 요람은 (3k−2)T₂/(3R)입니다. 강도 검토에는 제조사의 포설 중 허용값을 사용하세요. 표시는 소수 3자리까지, 비교는 반올림 전 값으로 합니다.</p>'+
      '<p><b>장비</b>　소요 견인력은 관로 출구장력에 출구 이후 추가 저항을 더한 값입니다. 정지 설정은 같은 측정 기준에서 케이블·장비·용구 한계와 최소 반경의 측압 환산 한계도 대조합니다. 설정값을 추천하지 않습니다. 기동 충격, 정지 지연, 활차 반력, 도르래 배율, 드럼 제동, 수직 인출과 구간별 장력 분담은 별도 검토합니다.</p>'+
      '<p>'+guideLink+' · 식 7-7, 7-10, 7-16~18, 7-20~22 및 그림 7-16　'+eqSource('cable')+'　'+eqSource('kea')+'</p>';
    function summary(d,c,r){
      const a=c.active;
      const cell=(label,n,u,extra)=>'<div><span>'+label+'</span><strong>'+val(n)+'</strong> '+u+'<small>'+extra+'</small></div>';
      return '<div class="cp-stats">'+cell('관로 출구장력',a.t,'kN',val(a.t/g)+' kgf')+cell('최대 측압',c.bends?a.peak:null,'kN/m',c.bends?a.worst+' · '+val(a.peak/g)+' kgf/m':'굴곡 없음')+
        cell('소요 견인력',r.need,'kN',r.extra===null?'추가 저항 입력 전':'출구 + '+val(r.extra)+' kN')+'</div>';
    }
    function levels(r,full=false){
      const items=r.over.length?r.over:r.pending;
      return '<div class="cp-state cp-'+r.level+'"><strong>'+r.title+'</strong> '+
        (items.length?safe((full?items:items.slice(0,3)).join(' · '))+(!full&&items.length>3?' 외 '+(items.length-3)+'건':''):'수치 대조만 완료했습니다. 실장비와 현장 조건을 별도 검토하세요.')+'</div>';
    }
    function comparison(d,c,paper=false){
      return '<div class="cp-compare">'+[c.ab,c.ba].map(a=>{
        const label='<strong>'+labelEnd(d,a.rev)+'</strong> '+val(a.t)+' kN　'+(c.bends?val(a.peak)+' kN/m':'굴곡 없음');
        const cls=a===c.active?'chosen':'';
        return paper?'<div class="'+cls+'">'+label+'</div>':'<button type="button" data-flow="'+(a.rev?'ba':'ab')+'" class="'+cls+'" aria-pressed="'+(a===c.active)+'">'+label+'</button>';
      }).join('')+'</div>';
    }
    const asTable=(heads,rows,cls)=>'<table class="cp-table '+cls+'"><thead><tr>'+heads.map(a=>'<th scope="col">'+a+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table>';
    function partTable(d,c){
      return asTable(['맨홀','형상','길이 m','입구 kN','출구 kN','측압 kN/m'],c.active.rows.map(p=>{
        const dir=p.rad*(c.active.rev?-1:1)>0?'우':'좌';
        const spanLabel=c.active.rev?idName(p.i+1)+'–'+idName(p.i):titleSpan(p.i);
        const hint=p.r?dir+val(Math.abs(p.rad)*180/Math.PI)+'° · R'+val(p.r):'';
        const alert=(num(d.press)&&p.pressure>=num(d.press))||(p.r&&num(d.minR)&&p.r<num(d.minR))||(num(d.cable)&&p.t>=num(d.cable));
        return '<tr class="'+(alert?'cp-hit':c.active.worst===p.tag?'cp-high':'')+'"><td>'+spanLabel+'</td><td>'+p.tag+(hint?'<small>'+hint+'</small>':'')+'</td><td>'+val(p.len)+'</td><td>'+val(p.entry)+'</td><td><b>'+val(p.t)+'</b></td><td>'+(p.r?val(p.pressure):'—')+'</td></tr>';
      }),'cp-segments');
    }
    function limitTable(r){
      return asTable(['항목','계산','기준','단위','대조'],r.checks.map(h=>{
        const text=!h.hit?'미확인':h.bad?h.min?'미달':'도달·초과':h.min?'반경 충족':'한계 미만';
        return '<tr class="'+(h.bad?'cp-hit':'')+'"><td>'+h.label+'</td><td>'+val(h.demand)+'</td><td>'+val(h.limit)+'</td><td>'+h.u+'</td><td>'+text+'</td></tr>';
      }),'cp-limits');
    }
    function suggestions(r){
      return '<details class="cp-candidates"><summary>장비별 비교 · 공개 상한과 계획 속도</summary><p>표에서 형식을 선택하면 장비별 현장 입력값이 초기화됩니다. 최대력과 최고 속도를 동시에 적용하지 마세요.</p>'+
        asTable(['장비 선택','최대 kN','최고 m/min','공개치 검토'],r.candidates.map(({id,reason})=>{
          const e=machines.find(m=>m.id===id);
          return '<tr class="'+(reason?'cp-hit':'')+'"><td><button type="button" data-machine="'+id+'">'+safe(e.name)+'</button></td><td>'+val(e.max)+'</td><td>'+val(e.speed)+'</td><td>'+safe(reason||(!e.max?'성능표 필요':'운전점 확인'))+'</td></tr>';
        }),'cp-models')+'</details>';
    }
    function findings(r){
      return (r.over.length&&r.pending.length?'<p>미확인 · '+safe(r.pending.join(' · '))+'</p>':'')+
        r.info.map(t=>'<p>'+safe(t)+'</p>').join('');
    }
    function update(){
      const c=calculate(data),e=equipment();
      $('context').textContent=data.real==='yes'?'현장값 대조 표시 · 작업 승인 별도':'초깃값은 계산 예시입니다. 실측값·허용표와 대조하세요.';
      $('route-note').textContent=c.error?'입력한 구간을 확인하세요.':'총 '+show(c.distance)+' m · 굴곡 '+c.bends+'곳 · D/d '+show(c.ratio)+' · '+c.pattern+' · k '+show(c.k);
      if(c.error){
        out.innerHTML='<div class="cp-state cp-bad" role="alert"><strong>계산 보류</strong> '+safe(c.error)+'</div>';return;
      }
      const r=evaluatePull(data,c,e),open=out.querySelector('.cp-candidates')?.open;
      out.innerHTML='<section class="df-sec cp-panel"><h3>포설 검토 <small>'+labelEnd(data,c.active.rev)+' · '+c.pattern+'</small><span>'+val(c.distance)+' m</span></h3>'+
        summary(data,c,r)+'<div role="status">'+levels(r)+'</div><div class="cp-compare-heading">방향별 출구장력 · 최대 측압 <span>시작장력 동일 가정</span></div>'+comparison(data,c)+
        planArt(data,c,e)+'</section>'+
        '<section class="df-sec"><h3>'+safe(e.name)+' <small>선정 검토</small></h3>'+limitTable(r)+levels(r,true)+findings(r)+suggestions(r)+'</section>'+
        '<section class="df-sec"><h3>구간별 포설장력·측압 <small>'+c.active.rows.length+'개 구간</small></h3>'+profileGraph(data,c)+partTable(data,c)+'<p>굴곡 길이는 원호 길이입니다. 중간 맨홀에서도 연속 견인으로 계산했습니다.</p></section>';
      if(open)out.querySelector('.cp-candidates').open=true;
    }
    function printCable(){
      const e=equipment(),d=data,c=calculate(d);
      const pair=items=>'<dl>'+items.map(([label,v])=>'<div><dt>'+label+'</dt><dd>'+safe(v||'미기재')+'</dd></div>').join('')+'</dl>';
      const title='케이블 포설 작업계획서';
      const start='<article class="cp-print"><h1>'+title+'<small>사전 검토용 · 작업 승인 별도</small></h1>'+
        pair([['공사·구간',d.site],['작업일 / 확인', [d.day,d.who].filter(Boolean).join(' / ')],['케이블',specs[d.spec]||d.name],['인입',hand[d.group]+' · '+$('mode').selectedOptions[0].textContent],['장비',e.name],['형식·번호',d.serial]]);
      if(c.error){printOnly(start+'<h3>계산 보류</h3><p>'+safe(c.error)+'</p></article>',title);return;}
      const r=evaluatePull(d,c,e),mcm=e.id==='mcm';
      const route=d.route.map((s,i)=>titleSpan(i)+' '+s.length+' m'+s.bends.map(b=>' / '+b.at+' m에서 '+(b.side==='r'?'우':'좌')+b.angle+'° R'+b.r+' m').join('')).join('　|　');
      const method='수평 관로 연속 견인 · 중량보정 k '+show(c.k)+' · '+c.pattern+' · D/d '+show(c.ratio)+' · '+guideLink;
      const plan=start+summary(d,c,r)+levels(r,true)+'<h3>차량 배치도 · '+labelEnd(d,c.active.rev)+'　'+val(c.distance)+' m</h3>'+planArt(d,c,e)+
        pair([['교통·유도',d.traffic],['지지·구획',d.guard],['운전원',d.driver],['작업지휘자',d.manager],['통신·재개',d.contact],['정지·검교정',d.test]])+
        '<p>맨홀·전력구 내부와 반동 구역을 비웁니다. 장력 급상승·신호 두절·구획 침범 시 전 장비 정지, 재가동 통제와 원인 확인 후 재승인합니다.</p>'+
        '<section class="cp-page"><h1>포설장력·측압 계산서<small>'+safe(e.name)+' · '+labelEnd(d,c.active.rev)+'</small></h1>'+
        pair([['중량 / 외경',d.mass+' kg/m · '+d.od+' mm'],['내경 / 마찰',d.duct+' mm · μ '+d.mu],['시작 / 추가',d.init+' kN / '+(d.extra?d.extra+' kN':'미확인')],['계획 속도',d.speed?d.speed+' m/min':'미확인'],['인입 조건',d.inlet],['허용 근거',d.reference],['제원표 근거',d.proof],['장비 근거',e.id==='manual'?'반입 장비 제원표 참조':equipmentSources[e.src][0]],
          ...(mcm?[['회선·채널',d.circuits+'회선 / '+(d.channel||'미확인')],['타 회선·합산',d.circuits==='2'?(d.other||'미확인')+' kN · '+(d.confirmed?'합산 가능 확인':'기준 확인 전'):'해당 없음']]:[])])+
        '<p>'+safe(route)+'</p><p>'+method+'</p><h3>방향별 출구장력 · 최대 측압 (같은 시작장력)</h3>'+comparison(d,c,true)+
        '<h3>구간별 계산</h3>'+profileGraph(d,c)+partTable(d,c)+'<h3>허용값 대조</h3>'+limitTable(r)+levels(r,true)+findings(r)+
        '<p>기동 충격·정지 지연·수직 인출·활차 반력 및 장비 고정은 별도 검토합니다. '+(e.id==='manual'?'':eqSource(e.src))+'</p><p>작성 __________________　검토 __________________　확인 __________________</p></section></article>';
      printOnly(plan,title);
    }
    const keys={spec:{...specs,custom:'직접'},group:hand,profile:profiles,dir:directions,feeder:placements,puller:placements,equip:names,mode:{eye:1,grip:1,other:1},circuits:{1:1,2:1},confirmed:{'':1,shared:1},real:{'':1,yes:1}};
    const wipe=fields=>fields.forEach(k=>data[k]='');
    function changed(){
      dirty=true;data.real='';
      if($('real'))$('real').value='';
      shareField.hidden=true;shareFeedback.textContent='';$('msg').textContent='';
    }
    function machinePick(id){
      if(!Object.hasOwn(names,id)||data.equip===id)return true;
      if(['serial','proof','test','rated','gear','stop','other','total','extra','channel'].some(k=>data[k])&&!confirm('장비를 바꾸면 기존 장비의 성능·연결구·정지 설정·추가 저항과 시험 기록을 비웁니다. 변경할까요?')){
        $('equip').value=data.equip;return false;
      }
      changed();wipe(['serial','proof','test','rated','gear','stop','extra','other','total','confirmed','channel','pullGap','guard']);data.circuits='1';data.equip=id;
      renderInputs();return true;
    }
    box.addEventListener('input',ev=>{
      const target=ev.target,k=target.dataset.k,pos=target.dataset.pos;
      if(target.tagName==='SELECT'||(!pos&&!k))return;
      changed();
      if(k==='speed'&&data.speed!==target.value.trim()){
        for(const field of ['rated','proof','test','total','confirmed'])if($(field)){$(field).value='';data[field]='';}
      }
      if(pos){
        const [i,j,field]=pos.split(','),s=data.route[i];
        (j==='-1'?s:s.bends[j])[field]=target.value.trim();
      }else data[k]=target.value.trim();
      update();
    });
    box.addEventListener('change',ev=>{
      const target=ev.target,k=target.dataset.k,pos=target.dataset.pos,v=target.value;
      if(target.tagName!=='SELECT')return;
      if(k==='equip'){machinePick(v);return;}
      if(k!=='real'){changed();update();}
      if(pos){
        const [i,j]=pos.split(',');data.route[i].bends[j].side=v;update();return;
      }
      if(!k)return;
      if(k==='spec'||k==='group'||k==='mode'){
        if(['cable','press','minR','reference','inlet'].some(key=>data[key])&&!confirm('인입 조건이 변경되므로 허용값과 근거를 비웁니다. 계속할까요?')){target.value=data[k];return;}
        wipe(['cable','press','minR','reference','inlet']);
        if(k==='spec'){
          const row=catalog[Number(v.slice(1))];data.mass=row?String(row[1]):'';data.od=row?String(row[2]):'';data.name='';
        }
      }
      if(k==='circuits')wipe(['confirmed','other','total','rated','stop','test','proof']);
      data[k]=v;dirty=true;
      if(['spec','group','mode','circuits'].includes(k))renderInputs();
      else update();
    });
    function fromEquipment(){
      const e=equipment(),rec=eqRecords.get(eqKey(e))||{};
      const pairs={speed:'speed',rated:'rated',gear:'gear',stop:'stop',proof:'doc',serial:'serial',test:'test',channel:'channel',cable:'cable'};
      const used=Object.entries(pairs).filter(([,v])=>rec[v]);
      if(e.id==='mcm'&&rec.lines&&rec.lines!==data.circuits){alert('반입 확인표의 동시 회선 수가 다릅니다. 운전 조건을 맞춰 주세요.');return;}
      if(!used.length){alert('같은 장비의 반입 확인표에 먼저 값을 입력하세요. MCM은 선택한 확인표를 사용합니다.');return;}
      if(!confirm(e.name+' '+(e.id==='mcm'?el('eq-slot').selectedOptions[0].textContent:'')+' 기록에서 '+used.length+'개 값을 가져옵니다. 같은 조수·채널·측정 위치인지 확인하세요. 기존 속도·허용값·정지·장비 기록과 동시운전 값은 비운 뒤 가져옵니다.'))return;
      changed();wipe(['speed','rated','gear','stop','proof','serial','test','cable','confirmed','total','other']);
      for(const [k,v] of used)data[k]=rec[v];renderInputs();
    }
    box.addEventListener('click',ev=>{
      const btn=ev.target.closest('[data-act]');if(!btn)return;
      const {act,i,j}=btn.dataset;
      if(act==='import'){fromEquipment();return;}
      const s=data.route[i];
      if((act==='del'||act==='delSpan')&&!confirm('선택한 '+(act==='del'?'굴곡':'맨홀 구간')+'을 지울까요?'))return;
      changed();
      if(act==='add'){data.route.push(span(''));data.to='';}
      if(act==='delSpan'){data.route.splice(Number(i),1);data.to='';}
      if(act==='curve')s.bends.push(bend('','','','r'));
      if(act==='del')s.bends.splice(Number(j),1);
      renderInputs();
      if(act==='curve'||act==='add'){
        const p=act==='curve'?i+','+(s.bends.length-1)+',at':(data.route.length-1)+',-1,length';
        box.querySelector('[data-pos="'+p+'"]').focus();
      }
    });
    out.onclick=ev=>{
      const button=ev.target.closest('button');
      if(button?.dataset.flow&&data.dir!==button.dataset.flow){changed();data.dir=button.dataset.flow;$('dir').value=data.dir;update();}
      if(button?.dataset.machine&&machinePick(button.dataset.machine))$('equip').scrollIntoView({block:'center'});
    };
    $('presets').onchange=ev=>{
      const v=ev.target.value;ev.target.value='';
      if(!v||dirty&&!confirm('현재 입력을 예시로 바꿀까요? 필요한 작성본은 먼저 저장하세요.'))return;
      data=preset(v);changed();dirty=false;renderInputs();
    };
    $('jump').onclick=()=>out.scrollIntoView({behavior:'instant'});
    $('print').onclick=printCable;
    $('save').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'conduit-pull-v1',data},null,2)],{type:'application/json'}));
      a.download='케이블_포설계획서.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      $('msg').textContent='저장 요청 완료 · 현장 정보가 포함된 JSON 파일을 내부 기준에 맞게 보관하세요.';
    };
    $('load').onclick=()=>$('file').click();
    function validate(o){
      const fail=()=>{throw Error('invalid');};
      if(o?.format!=='conduit-pull-v1'||!o.data||typeof o.data!=='object')fail();
      const d={};
      for(const k of Object.keys(blank)){
        if(k==='route')continue;
        const v=o.data[k];
        if(typeof v!=='string'||v.length>100||keys[k]&&!Object.hasOwn(keys[k],v))fail();
        d[k]=v;
      }
      const rows=o.data.route;
      if(!Array.isArray(rows)||!rows.length||rows.length>8)fail();
      let n=0;
      const length=v=>typeof v==='string'&&v.length<=14?v:fail();
      d.route=rows.map(row=>{
        if(!Array.isArray(row.bends)||(n+=row.bends.length)>12)fail();
        return span(length(row.length),...row.bends.map(b=>bend(length(b.at),length(b.angle),length(b.r),['r','l'].includes(b.side)?b.side:fail())));
      });
      return d;
    }
    $('file').onchange=async ev=>{
      const file=ev.target.files[0];ev.target.value='';if(!file)return;
      try{
        if(file.size>80000)throw Error();
        const d=validate(JSON.parse(await file.text()));
        if(dirty&&!confirm('현재 포설계획서를 저장본으로 교체할까요?'))return;
        data=d;changed();renderInputs();$('msg').textContent='작성본을 불러왔습니다. 현장값과 정지 설정을 다시 대조하세요.';
      }catch{alert('이 페이지에서 저장한 케이블 포설계획서 JSON 파일을 선택하세요.');}
    };
    $('method').insertAdjacentHTML('beforeend','<p>선택 링크는 공종·단계와 공개 규격 및 장비 형식만 전달합니다. 경로와 현장 기록은 작성본 파일로 저장하세요. 새로고침하면 화면에만 입력한 내용은 사라집니다.</p>');
    el('eq-pull').onclick=()=>{
      if(!Object.hasOwn(names,unit.id))return;
      if(!box.children.length)renderInputs();
      if(machinePick(unit.id))location.hash='cable-plan';
    };
    function openPlan(first,params){
      if(first){
        const id=params.get('eq'),spec=params.get('cable');
        if(Object.hasOwn(names,id))data.equip=id;
        if(Object.hasOwn(specs,spec)){
          const row=catalog[Number(spec.slice(1))];data.spec=spec;data.mass=String(row[1]);data.od=String(row[2]);
        }
        if(params.get('bundle')==='three')data.group='three';
      }
      renderInputs();
    }
    function share(url){
      url.searchParams.set('eq',data.equip);
      if(Object.hasOwn(specs,data.spec))url.searchParams.set('cable',data.spec);
      if(data.group==='three')url.searchParams.set('bundle','three');
    }
    return {openPlan,printCable,share};
  })();
  let nativePrint=false,planScope='',inspectionScope='';
  function print(native=false){
    if(printing)return true;
    if(view==='safety')return false;
    nativePrint=native;
    try {
      if(view==='cable-plan')cablePlan.printCable();else if(view==='equipment')printEquipment();else if(view==='planner')printPlan();else if(view==='field')sceneContent();else printQi();
    }finally {nativePrint=false;}
    return true;
  }
  const params=new URLSearchParams(location.search);
  const tabs=el('desk-tabs');
  tabs.hidden=false;
  let initial=true;
  function open(hash){
    const last=view;
    view=hash==='#cable-plan'?'cable-plan':hash==='#equipment'?'equipment':hash==='#planner'?'planner':hash==='#scenes'?'field':hash==='#inspection'?'inspection':'safety';
    const first=initial;
    initial=false;
    if(last!==view){shareField.hidden=true;shareFeedback.textContent='';}
    const selected=workOptions.filter(o=>o.checked).map(o=>o.value);
    const stage=stageOptions.find(o=>o.checked)?.value||'all';
    const chosen=selected.includes('dig')?'pipe':selected.includes('pull')?'pull':selected.includes('space')?'body':selected.includes('electric')?'electric':selected.includes('traffic')?'traffic':'pipe';
    const target=document.getElementById(hash.slice(1));
    el('scenes').hidden=view!=='field';
    el('planner').hidden=view!=='planner';
    el('inspection').hidden=view!=='inspection';
    el('equipment').hidden=view!=='equipment';
    el('cable-plan').hidden=view!=='cable-plan';
    for(const a of tabs.querySelectorAll('a')){
      if(a.dataset.deskNav===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    el('desk-hint').textContent=view==='safety'?'공종과 단계 선택 후 계획서·감리 탭으로 이동하세요.':'공유 링크에 작성 내용과 검측 결과는 포함되지 않습니다.';
    if(view==='safety'){
      delete document.body.dataset.desk;
      if(last!=='safety'&&target)requestAnimationFrame(()=>target===workPicker?window.scrollTo({top:0,behavior:'instant'}):target.scrollIntoView({behavior:'instant'}));
      return false;
    }
    document.body.dataset.desk=view;
    if(view==='cable-plan')cablePlan.openPlan(first,params);
    else if(view==='equipment'){
      const requested=first&&eqById(params.get('eq'));
      showEquipment(requested||(eqOpened?unit:selected.includes('lift')&&!selected.includes('pull')?eqCranes[0]:equipmentList[0]));
    }
    else if(view==='field'){
      if(last==='safety'){sceneScope='';fieldChoices.replaceChildren();}
      if(last==='planner'&&Object.hasOwn(whole,current)&&(!activeDrawing||realDrawing(current)&&current===activeDrawing)){scene=current;sceneScope=fieldKey();}
      openField(first,selected);
    }
    else if(view==='planner'){
      const key=selected.join('/')+'-'+activeDrawing;
      const job=params.get('job');
      if(last==='field'&&Object.hasOwn(jobs,scene))selectJob(scene);
      else if(last==='field'&&scene==='lift')selectJob(Object.hasOwn(jobs,activeDrawing)?activeDrawing:chosen==='pull'?'drum':'pipe');
      else if(first&&Object.hasOwn(jobs,job))selectJob(job);
      else if(planScope!==key)selectJob(Object.hasOwn(jobs,activeDrawing)?activeDrawing:chosen==='pull'?'drum':chosen==='body'?'body':'pipe');
      planScope=key;
      if(first&&eqById(params.get('model'))?.points)applyCrane(eqById(params.get('model')));
      if(eqChosen){
        const model=eqById(eqChosen);
        eqChosen='';
        if(model?.points&&applyCrane(model)){
          setSheet(false);
          requestAnimationFrame(()=>requestAnimationFrame(setCraneFocus));
        }
      }
    }else{
      const key=selected.join('/')+'-'+stage;
      if(inspectionScope!==key){
        lastLot[trade]=lot;
        trade=first&&Object.hasOwn(inspections,params.get('trade'))?params.get('trade'):chosen;
        phase=first&&Object.hasOwn(phases,params.get('phase'))?params.get('phase'):stage;
        lot=lastLot[trade]??0;
      }
      if(last==='field'&&['dig','pull','pipe','straight','body','drum','empty','lid'].includes(scene)){
        lastLot[trade]=lot;
        trade=whole[scene]?.trade??({dig:'pipe',pull:'pull',empty:'pull',lid:'body'})[scene];
        lot=lastLot[trade]??0;
      }
      inspectionScope=key;
      flow();showQi();
    }
    requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}));
    return true;
  }
  function link(url){
    if(view!=='safety'){
      url.hash=view==='field'?'scenes':view;
      url.searchParams.delete('date');
      if(view==='cable-plan')cablePlan.share(url);
      else if(view==='equipment')url.searchParams.set('eq',unit.id);
      else if(view==='field'){
        if(scene==='lift'&&activeDrawing)url.searchParams.set('detail','1');
        url.searchParams.set('scene',scene);
      }
      else if(view==='planner'){
        url.searchParams.set('job',current);
        if(matchedCrane())url.searchParams.set('model',matchedCrane().id);
        if(showing)url.searchParams.set('sheet','standard');
        if(draft().id!==firstTemplate(current)&&!(templateList[current][Number(draft().id)]?.[2]==='past'))url.searchParams.set('preset',draft().id);
      }
      else {
        url.searchParams.set('trade',trade);
        url.searchParams.set('phase',phase);
      }
    }
    return url.href;
  }
  return {open,print,link,printOnly};
})();

function openLinkedSection() {
  if (fieldDesk.open(location.hash)) return;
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
  if (target.matches('.schedule-item, .schedule-date-rules, #lift-math, #lift-samples, #rig-plan, #method-note, #materials')) {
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
restoreChecks(restored);
showScheduleDates();
showSelection();
canSave = true;
const sharedView = new URLSearchParams(location.search).get('view');
if (allowedDrawings.some(d => d.id === sharedView)) showDrawing(sharedView);
openLinkedSection();
if (restored && window.location.hash === '#checklist') {
  requestAnimationFrame(() => resultsTitle.scrollIntoView({ block: 'start', behavior: 'instant' }));
}
