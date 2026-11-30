'use strict';

const blank = (rows, cols) => Array(rows).fill('0'.repeat(cols));
const fromPositions = (width, rows) => rows.map(([ones = [], twos = []]) =>
  Array.from({length: width}, (_, i) => twos.includes(i + 1) ? 2 : Number(ones.includes(i + 1))).join(''));

const signal1 = fromPositions(17, [
  [[6,7,8,11,12]], [[6,8,10,12]], [[7,8,10,11,12]], [[8,10]],
  [[7,8,9,10,11]], [[6,7,9,11,12]], [[3,4,6,7,9,11,12,14,15]],
  [[4,7,9,11,14]], [[3,4,6,7,8,9,10,11,14]], [[5,9,13]],
  [[6,7,8,9,10,11,12]], [[7,8,9,10,11]], [[8,9,10]],
  [[7,8,9,10,11]], [[6,7,8,9,10,11,12]], [[8,10]], [[6,7,9,11,12]]
]);
const signal2 = fromPositions(17, [
  [], [[13],[5,6,11,12]], [[12,14],[4,7,11,13]],
  [[13,14],[3,9,10,11,12,15]], [[14,15],[4,7,8,9,10,11,12,13]],
  [[],[5,6,7,8,9,10,11,12]], [[],[5,6,7,8,9,10,12]], [[],[5,6,7,10,13,14]],
  [[15],[4,7,9]], [[11,15],[3,6,10]], [[4,5,7,8,12]], [], []
]);
const signal3 = [
  ...blank(2,17),'00000000000001100','00002222200011210','00022111220011110',
  '00221222122011000','02222222222211000','02222222222210000',
  '02222222222200000','00111000111000000',...blank(3,17)
];
const half = ['000000','010040','011102','012212','001112','000332','003332','031102','001000','000000'];
const mirrorRows = rows => rows.map(row => row + [...row.slice(0,-1)].reverse().join(''));
const butterfly = mirrorRows(half);
const decodeStages = [
  {name:'小愛心', target:['01010','11111','11111','01110','00100']},
  {name:'小火箭', target:['0001000','0011100','0011100','0010100','0111110','1111111','0001000']},
  {name:'小星星', target:[
    '000010000','000111000','000111000','111111111','011111110',
    '001111100','001111100','011101110','010000010'
  ]},
  {name:'大月亮', target:[
    '0000111110000','0001111000000','0011110000000','0111100000000',
    '0111100000000','1111100000000','1111100000001','0111110000010',
    '0111111000110','0011111111100','0001111111000','0000111110000'
  ]},
  {name:'神秘訊號', target:signal1}
];
const twoColorStages = [
  {name:'小臉', target:['01110','12121','11111','12221','01110']},
  {name:'小魚', target:[
    '00000000','00110000','01111002','11121122','11111122','01111002','00110000','00000000'
  ]},
  {name:'小機器人', target:[
    '000002000000','000002000000','000111111000','000121121000','000111111000',
    '020012210020','022111111220','000111111000','000220022000','000220022000'
  ]},
  {name:'神秘訊號', target:signal2}
];
const greenStages = [
  {name:'小葉子', target:['00012','00122','01220','12200','20000']},
  {name:'小樹', target:[
    '00012000','00111200','01111120','00111200','01111120','11111122','00022000','00022000'
  ]},
  {name:'小青蛙', target:[
    '000000000000','001100001100','012210012210','011111111110','111111111111',
    '112222222211','111111111111','011111111110','022110011220','022200002220'
  ]},
  {name:'神秘訊號', target:signal3}
];
const mirrorStages = [
  {name:'小愛心', target:['01010','11111','11111','01110','00100']},
  {name:'小花', target:['0010100','0112110','0022200','0001000','0101010','0011100','0001000']},
  {name:'小風箏', target:mirrorRows(['00002','00021','00211','02131','00211','00021','00002','00001','00003'])},
  {name:'神秘圖案', target:butterfly}
];
const station = [
  '0000001000','0002222200','0022333220','0222222222','0011111110',
  '0013314410','0013312410','0011114410','0411114414','0000000000'
];
const copyStages = [
  {name:'小旗子', target:['0110','0120','0200','0200']},
  {name:'小窗戶', target:['222222','233332','231132','231132','233332','222222']},
  {name:'小屋', target:['00022000','00222200','02222220','22111122','01331110','01331110','01114410','01114410']},
  {name:'太空休息站', target:station}
];

const colors = {
  paper: ['#f5f7ff','留白'], orange: ['#f77c36','橘色'], black: ['#292936','深灰'],
  lime: ['#a4c73d','淺綠'], green: ['#377b50','深綠'], yellow: ['#f9d641','黃色'],
  red: ['#df4738','紅色'], blue: ['#61aedb','藍色'], brown: ['#64483c','棕色'],
  purple: ['#a188fb','紫色']
};
const palette = (...names) => names.map(name => colors[name]);
const missions = [
  {title:'橘色訊號', desc:'從小方格開始塗色', icon:'▦', type:'decode', stages:decodeStages, colors:palette('paper','orange')},
  {title:'雙色訊號', desc:'用兩種顏色解碼', icon:'◫', type:'decode', stages:twoColorStages, colors:palette('paper','orange','black')},
  {title:'綠色訊號', desc:'分辨淺綠和深綠', icon:'▤', type:'decode', stages:greenStages, colors:palette('paper','lime','green')},
  {title:'找出三個剪影', desc:'看看圖案，找出影子', icon:'◈', type:'select'},
  {title:'畫出另一半', desc:'從半顆小愛心開始畫', icon:'◧', type:'mirror', stages:mirrorStages, colors:palette('paper','orange','yellow','red','black')},
  {title:'複製太空休息站', desc:'照著左邊的圖畫', icon:'▣', type:'copy', stages:copyStages, colors:palette('paper','orange','brown','blue','green')},
  {title:'馬賽克畫室', desc:'把手繪圖變成像素畫', icon:'✦', type:'draw', colors:palette('paper','green','yellow','red','blue','purple','orange','black')},
  {title:'是誰的影子？', desc:'把彩色圖案和影子配成一對', icon:'◒', type:'match'}
];
const distractors = [
  ['001111100001','011111110011','111111111111','111111111111','011111110011','001111100001'],
  ['0101010','1111111','0111110','1111111','0111110','0101010'],
  ['0101010','1101011','1111111','0111110','0111110','0011100'],
  ['00110011','00111111','01111110','11111100','00111110','00110110'],
  ['11010011','11010011','11010011','11010011','11010011'],
  ['1100011','1110111','0111110','0011100','0111110','1110111','1100011']
];
const sources = [
  [signal1,palette('paper','orange')],
  [signal2,palette('paper','orange','black')],
  [signal3,palette('paper','lime','green')]
];
const silhouettes = [
  ...distractors.map((shape,i) => ({shape, angle:[0,16,0,8,-18,11][i], correct:false})),
  ...sources.map(([shape]) => ({shape, angle:0, correct:true}))
];
function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
  }
  return shuffled;
}
const aliens = [
  ['0110110','0220220','0111110','1111111','1133311','1111111','1011101'],
  ['0305030','0005230','3335553','0005500','0005300','0030300','4400344'],
  ['0033300','0033300','0032300','3333333','3030303','3030303','3030303'],
  ['5000005','5053505','5553555','0053500','5553555','5053505','5000005'],
  ['0300030','0033300','0055300','0033300','0333330','3333333','3330333'],
  ['0555550','5225225','5553555','5553555','5555555','0505050','0303030']
];
const shadowOrder = [2,0,1,5,3,4];
const letter = i => String.fromCharCode(65 + i);
const key = 'pipi-pixel-class-complete-v1';
const $ = id => document.getElementById(id);
const drafts = missions.map(() => ({}));
let completed = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(stored)) completed = new Set(stored.filter(i => Number.isInteger(i) && i >= 0 && i < missions.length));
} catch {}
let current = -1;
let activeColor = 1;
let feedbackMessage = '';

function button(label, action, className = 'quiet') {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = className;
  setLessonText(element,label);
  if (action) element.addEventListener('click', action);
  return element;
}
function action(label, handler, primary = false) {
  $('actions').append(button(label, handler, primary ? 'primary' : 'quiet'));
}
function checkAnswer(handler) {
  action('檢查答案', () => {
    const correct = handler() === true;
    const stages = missions[current].stages;
    const stage = drafts[current].stage ?? 0;
    $('result-next').hidden = !(correct && stages && stage < stages.length - 1);
    setLessonText($('result-title'),correct ? '答對了！' : '再試試看');
    setLessonText($('result-message'),feedbackMessage);
    $('result').showModal();
    playResultSound(correct);
  }, true);
}
let audio;
function playResultSound(correct) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ??= new Audio();
    audio.resume().then(() => {
      const notes = correct ? [523.25,659.25,783.99] : [392,329.63];
      notes.forEach((frequency, i) => {
        const start = audio.currentTime + i * 0.13;
        const tone = audio.createOscillator();
        const volume = audio.createGain();
        tone.frequency.value = frequency;
        volume.gain.setValueAtTime(0.001,start);
        volume.gain.exponentialRampToValueAtTime(0.13,start + 0.025);
        volume.gain.exponentialRampToValueAtTime(0.001,start + 0.19);
        tone.connect(volume).connect(audio.destination);
        tone.start(start);
        tone.stop(start + 0.2);
      });
    }).catch(() => {});
  } catch {}
}
function feedback(message = '') {
  feedbackMessage = message;
  setLessonText($('feedback'),message);
}
function updateProgress() {
  setLessonText($('progress'),'完成 ' + completed.size + ' / ' + missions.length);
}
function complete(message) {
  completed.add(current);
  try { localStorage.setItem(key, JSON.stringify([...completed])); } catch {}
  updateProgress();
  feedback(message);
  return true;
}
function go(index) {
  const hash = index === -1 ? '' : '#mission-' + (index + 1);
  if (location.hash === hash) return;
  history.pushState(null, '', hash || location.href.split('#')[0]);
  renderRoute(true);
}
function renderRoute(focus = false) {
  if ($('result').open) $('result').close();
  const number = /^#mission-([1-8])$/.exec(location.hash);
  current = number ? Number(number[1]) - 1 : -1;
  $('home').hidden = current !== -1;
  $('play').hidden = current === -1;
  $('home-link').hidden = current === -1;
  if (current === -1) {
    renderHome();
    if (focus) $('mission-title').focus();
    return;
  }
  renderTask();
  if (focus) {
    window.scrollTo(0,0);
    $('task-title').focus({preventScroll:true});
  }
}
function renderHome() {
  $('missions').replaceChildren();
  missions.forEach((mission, index) => {
    const card = button('', () => go(index), 'mission');
    card.style.setProperty('--accent', ['#a4f5d0','#ffd19d','#cfbdff','#a3d9ff'][index % 4]);
    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.setAttribute('aria-hidden','true');
    icon.textContent = mission.icon;
    const title = document.createElement('b');
    setLessonText(title,(index + 1) + '　' + mission.title);
    const detail = document.createElement('small');
    setLessonText(detail,mission.desc);
    card.append(icon, title, detail);
    if (completed.has(index)) {
      card.classList.add('mission-complete');
      const status = document.createElement('small');
      status.className = 'done';
      setLessonText(status,'✓ 已完成');
      card.append(status);
    }
    $('missions').append(card);
  });
}
function renderTask() {
  const mission = missions[current];
  setLessonText($('page'),'任務 ' + (current + 1));
  setLessonText($('task-title'),mission.title);
  $('prev').disabled = current === 0;
  $('next').disabled = current === missions.length - 1;
  $('activity').replaceChildren();
  $('stages').replaceChildren();
  $('stages').setAttribute('aria-label',mission.type === 'draw' ? '格子大小' : '選關');
  $('palette').replaceChildren();
  $('actions').replaceChildren();
  activeColor = 1;
  feedback();
  const instructions = {
    decode:'照數字塗色。0 不用塗。塗完按「檢查答案」。',
    mirror:'看左邊，畫右邊。離中線一樣遠的格子，塗一樣的顏色。',
    copy:'看左邊的圖。在右邊畫一樣的圖。',
    select:'剪影是圖案的黑影。先看例子，再幫下面三張圖找影子。',
    draw:'選格子大小。在左邊畫圖，再按「轉成馬賽克」。',
    match:'先點彩色圖，再點它的影子。'
  };
  setLessonText($('instructions'),instructions[mission.type]);
  const draft = drafts[current];
  const stage = draft.stage ?? 0;
  const task = mission.stages ? {...mission, ...mission.stages[stage], warmup:stage < mission.stages.length - 1} : mission;
  if (mission.stages) {
    mission.stages.forEach(({name},i) => {
      const stageButton = button((i + 1) + ' ' + name, () => goToStage(i));
      stageButton.setAttribute('aria-pressed',String(stage === i));
      $('stages').append(stageButton);
    });
  }
  if (task.colors) renderPalette(task);
  if (mission.type === 'select') renderSelect();
  else if (mission.type === 'match') renderMatch();
  else if (mission.type === 'draw') renderDrawing(mission);
  else {
    if (mission.stages) draft.stages ??= mission.stages.map(() => ({}));
    renderPainting(task, mission.stages ? draft.stages[stage] : draft);
  }
}
function goToStage(index) {
  drafts[current].stage = index;
  renderTask();
  $('stages').children[index].focus();
}
function renderPalette(mission) {
  const paintButtons = document.createElement('div');
  paintButtons.className = 'paint-buttons';
  const eraser = button('橡皮擦', () => selectColor(0), 'quiet eraser');
  const options = [eraser];
  function selectColor(index) {
    activeColor = index;
    for (const [i, item] of options.entries()) {
      item.setAttribute('aria-pressed', String(i === activeColor));
    }
  }
  mission.colors.slice(1).forEach(([hex, name], offset) => {
    const index = offset + 1;
    const label = mission.type === 'decode' ? index + ' ' + name : name;
    const color = button(label, () => selectColor(index), 'quiet color');
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.setProperty('--paint',hex);
    color.prepend(swatch);
    options.push(color);
    paintButtons.append(color);
  });
  $('palette').append(paintButtons,eraser);
  selectColor(activeColor);
}
function dragPaint(surface, paint) {
  let pointer = null;
  surface.addEventListener('pointerdown', event => {
    if (pointer !== null || event.button !== 0) return;
    pointer = event.pointerId;
    surface.setPointerCapture(pointer);
    paint(event, true);
  });
  surface.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) paint(event, false);
  });
  for (const name of ['pointerup','pointercancel','lostpointercapture']) {
    surface.addEventListener(name, event => { if (event.pointerId === pointer) pointer = null; });
  }
}
function figure(label, content) {
  const item = document.createElement('figure');
  const caption = document.createElement('figcaption');
  setLessonText(caption,label);
  item.append(caption, content);
  return item;
}
function pair(left, right) {
  const boards = document.createElement('div');
  boards.className = 'boards';
  boards.append(left, right);
  $('activity').append(boards);
}
function makeBoard(cols, label) {
  const board = document.createElement('div');
  board.className = 'board';
  board.style.setProperty('--cols',cols);
  board.setAttribute('role','group');
  board.setAttribute('aria-label',label);
  return board;
}
function renderPainting(mission, draft) {
  const cols = mission.target[0].length;
  const expected = mission.target.join('').split('').map(Number);
  const isFixed = i => mission.type === 'mirror' && i % cols <= Math.floor(cols / 2);
  const fresh = () => expected.map((color,i) => isFixed(i) ? color : 0);
  const values = draft.colors ??= fresh();
  const board = makeBoard(cols,'作答格');
  board.classList.add('paint-board');
  board.style.maxWidth = Math.min(680, cols * 58) + 'px';
  const isDecode = mission.type === 'decode';
  const cells = expected.map((target, i) => {
    const cell = isFixed(i) ? document.createElement('span') : button('', null, 'cell');
    cell.className = 'cell';
    cell.dataset.cell = i;
    if (isFixed(i) && i % cols === Math.floor(cols / 2)) cell.classList.add('axis');
    if (!isFixed(i)) {
      cell.tabIndex = i === (mission.type === 'mirror' ? Math.floor(cols / 2) + 1 : 0) ? 0 : -1;
      cell.addEventListener('focus', () => {
        for (const other of board.querySelectorAll('button[tabindex="0"]')) other.tabIndex = -1;
        cell.tabIndex = 0;
      });
      cell.addEventListener('click', event => { if (event.detail === 0) paint(i); });
    }
    board.append(cell);
    return cell;
  });
  function show(i) {
    const cell = cells[i];
    const name = mission.colors[values[i]][1];
    cell.style.setProperty('--paint',mission.colors[values[i]][0]);
    cell.textContent = isDecode && values[i] === 0 ? expected[i] : '';
    cell.setAttribute('aria-label','第 ' + (Math.floor(i / cols) + 1) + ' 列第 ' + (i % cols + 1) + ' 格，' + (isDecode ? '數字 ' + expected[i] + '，' : '') + name);
    cell.classList.remove('error');
  }
  function clearErrors() {
    board.querySelectorAll('.error').forEach(cell => cell.classList.remove('error'));
    feedback();
  }
  function paint(i) {
    if (isFixed(i) || values[i] === activeColor) return;
    if (feedbackMessage) clearErrors();
    values[i] = activeColor;
    show(i);
  }
  board.addEventListener('keydown', event => {
    const steps = {ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1};
    if (!(event.key in steps) || event.target.dataset.cell === undefined) return;
    event.preventDefault();
    const from = Number(event.target.dataset.cell);
    const to = from + steps[event.key];
    if (event.key === 'ArrowLeft' && from % cols === 0 || event.key === 'ArrowRight' && from % cols === cols - 1) return;
    if (cells[to] && !isFixed(to)) cells[to].focus();
  });
  let previous = null;
  dragPaint(board, (event, first) => {
    if (first) previous = null;
    const item = document.elementFromPoint(event.clientX,event.clientY);
    if (!item || !board.contains(item) || item.dataset.cell === undefined) {
      previous = null;
      return;
    }
    const i = Number(item.dataset.cell);
    const x = i % cols, y = Math.floor(i / cols);
    if (first && !isFixed(i)) item.focus({preventScroll:true});
    if (previous) {
      const distance = Math.max(Math.abs(x - previous.x), Math.abs(y - previous.y));
      for (let step = 1; step < distance; step++) {
        const t = step / distance;
        paint(Math.round(previous.y + (y - previous.y) * t) * cols + Math.round(previous.x + (x - previous.x) * t));
      }
    }
    paint(i);
    previous = {x,y};
  });
  cells.forEach((_,i) => show(i));
  if (mission.type === 'copy') {
    const reference = staticBoard(mission.target,mission.colors);
    reference.style.maxWidth = board.style.maxWidth;
    pair(figure('設計圖',reference), figure('你的作品',board));
  }
  else if (mission.type === 'mirror') {
    const wrapper = document.createElement('div');
    wrapper.className = 'mirror-board';
    wrapper.style.maxWidth = board.style.maxWidth;
    const labels = document.createElement('div');
    labels.className = 'mirror-labels';
    for (const text of ['看左邊','中線','畫右邊']) {
      const label = document.createElement('span');
      setLessonText(label,text);
      labels.append(label);
    }
    wrapper.append(labels, board);
    $('activity').append(wrapper);
  } else $('activity').append(board);
  checkAnswer(() => {
    let remaining = 0;
    cells.forEach((cell, i) => {
      const different = values[i] !== expected[i];
      cell.classList.toggle('error',different && values[i] !== 0);
      if (different) remaining++;
    });
    if (remaining) feedback('還有 ' + remaining + ' 格要改。粉紅框是塗錯的格子。');
    else {
      if (isDecode) cells.forEach(cell => { cell.textContent = ''; });
      if (mission.warmup) {
        feedback('這關完成了！可以試試下一關。');
        return true;
      }
      return complete('完成！仔細看看，你還原了什麼圖案？');
    }
  });
  action('重畫', () => {
    values.splice(0, values.length, ...fresh());
    cells.forEach((_,i) => show(i));
    feedback('已清除這題的作答。');
  });
}
function staticBoard(rows, inks) {
  const board = makeBoard(rows[0].length,'像素圖');
  for (const color of rows.join('')) {
    const cell = document.createElement('span');
    cell.className = 'cell';
    cell.style.setProperty('--paint',inks[color][0]);
    cell.setAttribute('aria-label',inks[color][1]);
    board.append(cell);
  }
  return board;
}
function iconBoard(rows, inks, angle = 0, shadow = '#cab9ff') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 144;
  canvas.setAttribute('aria-hidden','true');
  const ctx = canvas.getContext('2d');
  const width = Math.max(...rows.map(row => row.length));
  const unit = Math.floor(113 / Math.max(width,rows.length));
  ctx.translate(72,72);
  ctx.rotate(angle * Math.PI / 180);
  rows.forEach((row,y) => [...row].forEach((color,x) => {
    if (color === '0') return;
    ctx.fillStyle = inks ? inks[color][0] : shadow;
    ctx.fillRect(x * unit - width * unit / 2,y * unit - rows.length * unit / 2,unit - 1,unit - 1);
  }));
  return canvas;
}
function choice(label, art, onClick) {
  const card = button('',onClick,'choice');
  if (label) card.setAttribute('aria-label',label);
  const name = document.createElement('small');
  setLessonText(name,label);
  card.append(art,name);
  card.setAttribute('aria-pressed','false');
  return card;
}
function renderSelect() {
  const draft = drafts[current];
  const selected = draft.selected ??= new Set();
  const choices = draft.choices ??= shuffle(silhouettes);
  function examples(title, items) {
    const section = document.createElement('section');
    section.className = 'shadow-guide';
    const heading = document.createElement('h3');
    setLessonText(heading,title);
    const pictures = document.createElement('div');
    pictures.className = 'shadow-pictures';
    items.forEach(([label, shape, inks]) => pictures.append(figure(label,iconBoard(shape,inks,0,inks ? undefined : '#242335'))));
    section.append(heading,pictures);
    $('activity').append(section);
  }
  examples('看例子', [
    ['彩色愛心',decodeStages[0].target,palette('paper','red')],
    ['愛心的剪影',decodeStages[0].target,null]
  ]);
  examples('幫這三張圖找影子',sources.map(([shape,inks],i) => ['圖 ' + (i + 1),shape,inks]));
  const heading = document.createElement('h3');
  setLessonText(heading,'點選三張剪影');
  $('activity').append(heading);
  const grid = document.createElement('div');
  grid.className = 'choices';
  choices.forEach(({shape,angle},i) => {
    const card = choice('剪影 ' + letter(i),iconBoard(shape,null,angle,'#242335'),() => {
      if (selected.has(i)) selected.delete(i);
      else if (selected.size < 3) selected.add(i);
      else return feedback('請先取消一張已選的剪影。');
      card.setAttribute('aria-pressed',String(selected.has(i)));
      feedback('已選 ' + selected.size + ' / 3 張');
    });
    card.setAttribute('aria-pressed',String(selected.has(i)));
    grid.append(card);
  });
  $('activity').append(grid);
  checkAnswer(() => {
    if (selected.size !== 3) return feedback('請選滿三張剪影。');
    const correct = [...selected].filter(i => choices[i].correct).length;
    if (correct === 3) return complete('找到了！三張剪影都正確。');
    else feedback('答對 ' + correct + ' 張。再看看圖案的外形。');
  });
  action('取消選取', () => {
    selected.clear();
    for (const card of grid.children) card.setAttribute('aria-pressed','false');
    feedback();
  });
}
function renderMatch() {
  const links = drafts[current].links ??= new Map();
  let selected = null;
  const group = document.createElement('div');
  group.className = 'match';
  const inks = palette('paper','green','yellow','red','orange','blue');
  const cards = [[], []];
  function partnerFor(isShadow, i) {
    return isShadow ? [...links].find(([,v]) => v === i)?.[0] : links.get(i);
  }
  function updateCards() {
    cards.forEach((column, side) => column.forEach((card,i) => {
      const partner = partnerFor(side === 1, i);
      const label = side ? letter(i) : String(i + 1);
      const suffix = partner === undefined ? '' : ' ／ ' + (side ? partner + 1 : letter(partner));
      card.lastElementChild.textContent = label + suffix;
      card.setAttribute('aria-label',label);
      if (suffix) card.setAttribute('aria-description','已配對 ' + (side ? partner + 1 : letter(partner)));
      else card.removeAttribute('aria-description');
      card.setAttribute('aria-pressed',String(!side && selected === i));
    }));
  }
  function drawCards() {
    group.replaceChildren();
    for (const isShadow of [false,true]) {
      const column = document.createElement('section');
      const title = document.createElement('h3');
      setLessonText(title,isShadow ? '影子' : '彩色圖案');
      const grid = document.createElement('div');
      grid.className = 'choices';
      (isShadow ? shadowOrder : aliens.map((_,i) => i)).forEach((id,i) => {
        const card = choice('',iconBoard(aliens[id],isShadow ? null : inks,isShadow ? [-13,15,-17,0,-13,0][i] : 0),() => {
          if (!isShadow) {
            selected = selected === i ? null : i;
            feedback(selected === null ? '' : '已選圖案 ' + (selected + 1) + '。請點它的影子。');
          } else {
            if (selected === null) return feedback('先選一張彩色圖案。');
            const partner = partnerFor(true,i);
            if (partner !== undefined) links.delete(partner);
            links.set(selected,i);
            feedback('已配對圖案 ' + (selected + 1) + ' 和影子 ' + letter(i) + '。');
            selected = null;
          }
          updateCards();
        });
        cards[Number(isShadow)].push(card);
        grid.append(card);
      });
      column.append(title,grid);
      group.append(column);
    }
  }
  drawCards();
  updateCards();
  $('activity').append(group);
  checkAnswer(() => {
    if (links.size !== aliens.length) return feedback('已配對 ' + links.size + ' / 6 組，請配完再檢查。');
    const correct = [...links].filter(([id,i]) => shadowOrder[i] === id).length;
    if (correct === aliens.length) return complete('六組都配對成功！');
    else feedback('配對正確 ' + correct + ' / 6 組。可以選圖案重新配對。');
  });
  action('重新配對', () => {
    links.clear();
    selected = null;
    updateCards();
    feedback();
  });
}
function renderDrawing(mission) {
  const draft = drafts[current];
  const sizes = [10,14,20];
  let size = draft.size ?? sizes[0];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 280;
  canvas.className = 'drawing';
  canvas.setAttribute('aria-label','手繪區');
  const ctx = canvas.getContext('2d',{willReadFrequently:true});
  function clear() {
    ctx.fillStyle = mission.colors[0][0];
    ctx.fillRect(0,0,280,280);
  }
  clear();
  if (draft.image) ctx.putImageData(draft.image,0,0);
  let previous;
  dragPaint(canvas,(event, first) => {
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width * 280;
    const y = (event.clientY - bounds.top) / bounds.height * 280;
    if (first) previous = {x,y};
    const ink = mission.colors[activeColor][0];
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.lineCap = 'round';
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.moveTo(previous.x,previous.y);
    ctx.lineTo(x,y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x,y,9.5,0,Math.PI * 2);
    ctx.fill();
    previous = {x,y};
    draft.image = ctx.getImageData(0,0,280,280);
  });
  const output = figure('馬賽克',staticBoard(draft.mosaic || blank(size,size),mission.colors));
  pair(figure('手繪區',canvas),output);
  function show(rows) {
    output.lastElementChild.replaceWith(staticBoard(rows,mission.colors));
  }
  function convert() {
    const data = ctx.getImageData(0,0,280,280).data;
    const rgb = mission.colors.map(([hex]) => hex.slice(1).match(/../g).map(channel => parseInt(channel,16)));
    const cellSize = 280 / size;
    return Array.from({length:size},(_,row) => Array.from({length:size},(_,col) => {
      const counts = Array(rgb.length).fill(0);
      for (let sy = 0; sy < 8; sy++) for (let sx = 0; sx < 8; sx++) {
        const x = Math.floor((sx + 0.5) * cellSize / 8);
        const y = Math.floor((sy + 0.5) * cellSize / 8);
        const offset = ((row * cellSize + y) * 280 + col * cellSize + x) * 4;
        let nearest = 0;
        let best = Infinity;
        rgb.forEach((color,i) => {
          const distance = color.reduce((sum, channel, j) => sum + (channel - data[offset + j]) ** 2,0);
          if (distance < best) { best = distance; nearest = i; }
        });
        counts[nearest]++;
      }
      const strongest = counts.indexOf(Math.max(...counts.slice(1)),1);
      return counts[strongest] >= 4 ? strongest : 0;
    }).join(''));
  }
  sizes.forEach(count => {
    const option = button(count + ' × ' + count + ' 格', () => {
      size = draft.size = count;
      for (const item of $('stages').children) item.setAttribute('aria-pressed',String(item === option));
      if (draft.mosaic) draft.mosaic = convert();
      show(draft.mosaic || blank(size,size));
      feedback();
    });
    option.setAttribute('aria-pressed',String(size === count));
    $('stages').append(option);
  });
  action('轉成馬賽克', () => {
    const rows = convert();
    if (!rows.some(row => /[1-7]/.test(row))) return feedback('先在左邊畫一些顏色，再試一次。');
    draft.mosaic = rows;
    show(rows);
    complete('完成！比較兩張圖，哪些細節消失了？');
  },true);
  action('重畫', () => {
    clear();
    draft.image = draft.mosaic = null;
    show(blank(size,size));
    feedback();
  });
}

$('start').addEventListener('click', () => $('mission-title').focus());
$('home-link').addEventListener('click', () => go(-1));
$('prev').addEventListener('click', () => go(current - 1));
$('next').addEventListener('click', () => go(current + 1));
$('result-next').addEventListener('click', () => {
  $('result').close();
  goToStage((drafts[current].stage ?? 0) + 1);
});
window.addEventListener('hashchange', () => renderRoute(true));
annotatePageText();
updateProgress();
renderRoute();

