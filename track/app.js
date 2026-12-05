const get = id => document.getElementById(id);
const directions = [[0,-1],[1,0],[0,1],[-1,0]];
const endpoints = [[50,0],[100,50],[50,100],[0,50]];
const kinds = [
  {name:'直線', mask:5}, {name:'彎道', mask:3}, {name:'三岔', mask:11},
  {name:'十字', mask:15}, {name:'路障', mask:16}, {name:'橡皮擦', mask:0}
];
const directionNames = ['上','右','下','左'];
let size = 6, mode = 'design', task = 'match', selected = 1, angle = 0;
let design = [], exercise = [], target = [], blocked = [], route = [], car = null, trip = 0;
const spin = mask => mask < 16 ? ((mask << 1) & 15) | (mask >> 3) : mask;
const selection = () => Array.from({length:angle}).reduce(spinMask => spin(spinMask),kinds[selected].mask);
const current = () => mode === 'design' ? design : exercise;
const bit = d => 1 << d;
const last = () => size * size - 1;
const neighbor = (index,d) => {
  const [dx,dy] = directions[d];
  const x = index % size + dx, y = Math.floor(index / size) + dy;
  return x >= 0 && x < size && y >= 0 && y < size ? y * size + x : -1;
};

function newMap(random = true) {
  const map = Array(size * size).fill(0);
  let cell = 0;
  map[0] = 8;
  function extend(d) {
    const next = neighbor(cell,d);
    map[cell] |= bit(d);
    map[next] |= bit((d + 2) % 4);
    cell = next;
  }
  for (let y = 0; y < size; y++) {
    const column = y === size - 1 ? size - 1 : random ? Math.floor(Math.random() * size) : [2,2,4,1,1][y];
    while (cell % size !== column) extend(cell % size < column ? 1 : 3);
    if (y < size - 1) extend(2);
  }
  map[last()] |= 2;
  return map;
}

function findRoute(map) {
  if (!(map[0] & 8) || !(map[last()] & 2)) return [];
  const previous = new Map([[0,-1]]);
  const queue = [0];
  for (const cell of queue) {
    if (cell === last()) {
      const path = [];
      for (let index = cell; index !== -1; index = previous.get(index)) path.push(index);
      return path.reverse();
    }
    for (let d = 0; d < 4; d++) {
      const next = neighbor(cell,d);
      if ((map[cell] & bit(d)) && (map[next] & bit((d+2)%4)) && !previous.has(next)) {
        previous.set(next,cell);
        queue.push(next);
      }
    }
  }
  return [];
}

function tile(mask, active = false) {
  const shell = '<svg viewBox="0 0 100 100" aria-hidden="true">';
  if (!mask) return '';
  if (mask === 16) return shell + '<rect x="17" y="37" width="66" height="28" rx="5" fill="#e47b59"/><path d="M24 59l13-16m7 16l13-16m7 16l13-16" stroke="#fff7e4" stroke-width="6"/><path d="M27 65v13m46-13v13" stroke="#33443e" stroke-width="6"/></svg>';
  const arms = endpoints.filter((_,i) => mask & bit(i));
  const path = arms.length === 2 ? 'M'+arms[0].join(' ')+' Q50 50 '+arms[1].join(' ') :
    arms.map(p => 'M50 50L'+p.join(' ')).join('');
  const road = active ? '#286348' : '#344a44';
  return shell + '<path d="'+path+'" fill="none" stroke="#a9bbb1" stroke-width="55"/><path d="'+path+'" fill="none" stroke="'+road+'" stroke-width="47"/>' +
    '<path d="'+path+'" fill="none" stroke="#e9d58b" stroke-width="3" stroke-dasharray="8 6"/>' +
    (arms.length > 2 ? '<circle cx="50" cy="50" r="8" fill="'+road+'" stroke="#e9d58b" stroke-width="2"/>' : '') + '</svg>';
}

function describe(mask) {
  if (!mask) return '空格';
  if (mask === 16) return '路障';
  return '軌道通往' + directionNames.filter((_,d) => mask & bit(d)).join('、');
}
function port(index) {
  return index === 0 ? '<span class="port entry">起</span>' :
    index === last() ? '<span class="port exit">終</span>' : '';
}
function stopTrip(message = '') {
  trip++;
  route = [];
  car = null;
  get('status').textContent = message;
}
function resetExercise() {
  exercise = Array(size * size).fill(0);
  blocked = [];
  if (task === 'obstacle') {
    const empty = exercise.map((_,i) => i).filter(i => !target[i]).sort((a,b) => {
      const center = (size - 1) / 2;
      const distance = i => Math.abs(i % size - center) + Math.abs(Math.floor(i / size) - center);
      return distance(a) - distance(b);
    });
    blocked = empty.slice(0,Math.max(1,size / 2));
    blocked.forEach(i => exercise[i] = 16);
  }
}

function setTask(next) {
  if (mode === 'play' && task === next) return;
  task = next;
  mode = 'play';
  target = findRoute(design).length && design.every(mask => mask !== 16) ? design.slice() : newMap();
  resetExercise();
  stopTrip();
  render();
}
function paint(index) {
  if (mode === 'play' && blocked.includes(index)) {
    get('status').textContent = '這一格有固定路障，請從旁邊繞過。';
    return;
  }
  const mask = selection();
  if (mask === 16 && (index === 0 || index === last())) {
    get('status').textContent = '起點和終點需要保留給巡邏車。';
    return;
  }
  stopTrip();
  current()[index] = mask;
  renderBoard(index);
}

function renderBoard(focus) {
  const board = get('board');
  board.style.setProperty('--n',size);
  board.innerHTML = current().map((mask,i) => {
    const ghost = mode === 'play' && task === 'match' && !mask;
    return '<button class="cell" data-cell="'+i+'" aria-label="第 '+(Math.floor(i/size)+1)+' 列第 '+(i%size+1)+' 欄，'+describe(mask)+'">'+
      (ghost ? '<span class="ghost">'+tile(target[i])+'</span>' : tile(mask,route.includes(i))) +
      port(i)+(i === car ? '<span class="car" aria-hidden="true">🚓</span>' : '')+'</button>';
  }).join('');
  if (focus !== undefined) board.children[focus]?.focus({preventScroll:true});
}
function renderTools() {
  get('palette').innerHTML = kinds.map(({name,mask},i) => '<button data-piece="'+i+'" draggable="true" aria-pressed="'+(selected===i)+'">'+
    (tile(mask) || '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 50h40" stroke="#475f53" stroke-width="6"/></svg>')+name+'</button>').join('');
  get('preview').innerHTML = tile(selection());
  get('rotate').disabled = kinds[selected].mask % 15 === 0 || kinds[selected].mask === 16;
  get('tool-note').textContent = '選拼片後點方格，也可以拖曳放置。'+(selection() ? '目前選擇：'+describe(selection())+'。' : '');
}
function render() {
  const editing = mode === 'design';
  get('design').setAttribute('aria-pressed',editing);
  get('play').setAttribute('aria-pressed',!editing);
  get('title').textContent = editing ? '設計軌道地圖' : '軌道地板大拼圖';
  get('instructions').textContent = editing ? '設計一條讓巡邏車從左上角開到右下角警察局的路。' : '放置並旋轉拼片，接通起點和警察局。';
  get('custom').hidden = !editing;
  for (const button of get('challenges').children) button.setAttribute('aria-pressed',!editing && button.dataset.task === task);
  get('mission-note').textContent = editing ? '先試開巡邏車，再把完成的地圖變成配對題。' : {
    match:'觀察淡色底圖，拼出相同的位置和方向。',free:'想好路線，再從空白方格開始鋪路。',obstacle:'先找出路障的位置，再鋪出一條能繞過它們的路。'
  }[task];
  renderTools();
  renderBoard();
}

async function check() {
  stopTrip();
  const path = findRoute(current());
  if (mode === 'play' && task === 'match') {
    const wrong = exercise.filter((mask,i) => mask !== target[i]).length;
    if (wrong) {
      renderBoard();
      get('status').textContent = '還有 '+wrong+' 格和底圖不同。看看拼片的位置和開口方向。';
      return;
    }
  }
  if (!path.length) {
    renderBoard();
    get('status').textContent = '巡邏車還開不到警察局。沿著起點檢查相鄰拼片的開口。';
    return;
  }
  route = path;
  const attempt = trip;
  get('status').textContent = '巡邏車出發了！';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const index of reduced ? [path.at(-1)] : path) {
    if (attempt !== trip) return;
    car = index;
    renderBoard(document.activeElement?.dataset.cell);
    if (!reduced) await new Promise(resolve => setTimeout(resolve,145));
  }
  if (attempt === trip) get('status').textContent = '成功抵達警察局！走過了 '+path.length+' 格。';
}

function printSheet() {
  const reference = mode === 'design' ? design : target;
  const showGuide = mode === 'design' || task === 'match';
  const grid = reference.map((mask,i) => '<div class="paper-cell">'+
    (blocked.includes(i) && mode === 'play' ? tile(16) : showGuide ? '<span class="ghost">'+tile(mask)+'</span>' : '')+port(i)+'</div>').join('');
  const pieces = showGuide ? reference.filter(Boolean) :
    [...reference.filter(Boolean),5,5,3,3,11,15];
  get('worksheet').innerHTML = '<h1>軌道小工坊</h1><p>姓名 ____________________</p>'+
    '<p>沿虛線剪下拼片，旋轉並放上方格，讓巡邏車開到警察局。</p>'+
    '<div class="paper-labels"><span>🚓 起點</span><span>🏢 警察局</span></div>'+
    '<div class="paper-grid" style="--n:'+size+'">'+grid+'</div><h2>可剪軌道拼片</h2>'+
    '<div class="paper-tiles">'+pieces.map(mask => '<div class="paper-cell">'+tile(mask)+'</div>').join('')+'</div>';
  window.print();
}
get('design').onclick = () => {
  if (mode === 'design') return;
  mode = 'design';
  stopTrip();
  render();
};
get('play').onclick = () => { if (mode !== 'play') setTask('match'); };
get('challenges').onclick = event => {
  const next = event.target.dataset.task;
  if (next) setTask(next);
};
get('custom').onclick = () => {
  if (!findRoute(design).length) {
    get('status').textContent = '先接通起點和警察局，就能用這張地圖練習。';
    return;
  }
  task = 'match';
  mode = 'play';
  target = design.slice();
  resetExercise();
  stopTrip();
  render();
};
get('size').onchange = event => {
  size = Number(event.target.value);
  design = newMap();
  target = design.slice();
  resetExercise();
  stopTrip();
  render();
};
get('generate').onclick = () => {
  if (mode === 'design') design = newMap();
  else {
    target = newMap();
    resetExercise();
  }
  stopTrip('已換上新地圖。');
  render();
};
get('clear').onclick = () => {
  if (mode === 'design') design.fill(0);
  else resetExercise();
  stopTrip('已清空拼片。');
  renderBoard();
};
get('palette').onclick = event => {
  const piece = event.target.closest('[data-piece]');
  if (!piece) return;
  selected = Number(piece.dataset.piece);
  angle = 0;
  renderTools();
  get('palette').children[selected].focus({preventScroll:true});
};
get('rotate').onclick = () => {
  angle = (angle + 1) % 4;
  renderTools();
};
get('board').onclick = event => {
  const cell = event.target.closest('[data-cell]');
  if (cell) paint(Number(cell.dataset.cell));
};
get('palette').ondragstart = event => {
  const piece = event.target.closest('[data-piece]');
  if (!piece) return;
  event.dataTransfer.setData('application/x-track-piece',piece.dataset.piece);
  event.dataTransfer.effectAllowed = 'copy';
};
get('board').ondragover = event => {
  if (event.dataTransfer.types.includes('application/x-track-piece')) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  }
};
get('board').ondrop = event => {
  const cell = event.target.closest('[data-cell]');
  const piece = event.dataTransfer.getData('application/x-track-piece');
  if (!cell || !/^[0-5]$/.test(piece)) return;
  event.preventDefault();
  if (selected !== Number(piece)) angle = 0;
  selected = Number(piece);
  renderTools();
  paint(Number(cell.dataset.cell));
};
get('board').onkeydown = event => {
  const d = ['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(event.key);
  const index = Number(event.target.dataset.cell);
  if (d < 0 || !Number.isInteger(index)) return;
  event.preventDefault();
  const next = neighbor(index,d);
  if (next >= 0) get('board').children[next].focus();
};
get('check').onclick = check;
get('print').onclick = printSheet;
design = newMap(false);
render();
