/* 움직이는 로고 포트폴리오 — 외부 라이브러리 없음 (WebGL + Canvas 2D)

   1. PROJECTS   작업 목록. 여기만 고치면 내용이 바뀝니다.
   2. LOGOS      앱 로고 그림 (단색 픽셀)
   3. WebGL      로고(회전), 파티클
   4. 캐러셀      드래그, 휠, 키보드, 스냅. 4개부터 무한 반복, 3개 이하는 있는 만큼만 표시
   5. 상세 화면

   공통 항목
     desc:  상세 화면 설명. \n 을 넣으면 줄이 바뀝니다.
     zusuk: 설명 아래 작고 흐리게 붙는 주석. 필요 없으면 생략
     links: 설명 아래에 나오는 링크 버튼. 1개~4개
            [{name:'버튼 이름', url:'https://...'}, ...]  url이 비어 있으면 흐리게 보이고 눌리지 않습니다.
     more:  상세 화면을 아래로 내리면 나오는 스크린샷과 설명. 없으면 생략 (스크롤도 생기지 않음)
            [{img:'img/a.png', text:'설명'}, {img:'img/b.png'}, {text:'글만'}] 처럼 원하는 만큼.
            이미지를 못 찾으면 점선 상자가 보입니다. 이 이미지는 로컬 서버 없이도 보입니다.

   로고 항목
     logo:  LOGOS의 이름, 또는 이미지 경로 'img/logo.png' (정사각형, 배경 투명 권장)
     color: 로고와 파티클 색. 이미지 로고는 원래 색을 유지합니다.
            ['#..', '#..', '#..'] 처럼 3개까지 넣으면 파티클이 여러 색으로 섞입니다.
     side:  'art' 를 넣으면 로고 그림의 색이 옆면까지 이어집니다. 없으면 회색 옆면
     tile:  로고 바탕색
     radius: 모서리 둥글기. 0 = 각진 네모, .23 = 앱 아이콘, .5 = 원
     dust:  파티클 모양. 'plus' | 'flower' | 'dot' | 'dash' | 'square' 중 하나 또는 여러 개
     count: 파티클 개수
     hover: 'spin' 을 넣으면 마우스를 올릴 때 한 바퀴 회전

   로고에 이미지 파일을 쓸 때는 파일을 더블클릭하지 말고 로컬 서버로 여세요.
     예) npx serve                                                        */
{
'use strict';

/* ───────── 1. 작업 목록 ───────── */
/* Strictcolor 로고. 파일 대신 코드에 넣어 두어 더블클릭으로 열어도 보입니다. */
const STRICT_LOGO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 100 100"><path fill="#fffff1" d="M0 0h20v100H0z"/><path fill="#fff28b" d="M20 0h68v100H20z"/><path fill="#ff563d" d="M88 0h12v100H88z"/></svg>');
const PROJECTS = {
  dev: [
    {title:'라우프', kind:'루틴 관리 투두리스트 앱', logo:'wand', color:'#a4c667', tile:'#f6f6f6', radius:.23,
      dust:['plus', 'flower'], count:22, hover:'spin',
      bg:'#dcebc2', ink:'#1f1a29',
      links:[
        {name:'Go to App Store', url:'https://apps.apple.com/kr/app/%EB%9D%BC%EC%9A%B0%ED%94%84/id6845106945'},
        {name:'이용약관', url:'https://diagnostic-mist-786.notion.site/42c11e9151ec80af88b9fa30d531024f'},
        {name:'개인정보처리방침', url:'https://diagnostic-mist-786.notion.site/43011e9151ec8092b6c2c8bae89d6a63'},
        {name:'지원 페이지', url:'https://diagnostic-mist-786.notion.site/43211e9151ec807f88bfdc4b88853ae6'}
      ],
      desc:'나의 라이프, 나의 라우프. \n루틴 관리용 투두리스트 앱입니다.',
      zusuk:'아이폰, 아이패드에서 다운로드 가능!',
      /* 스크린샷 영역: 다시 보이게 하려면 이 줄과 아래 닫는 줄을 지우세요
      more:[
        {img:'img/rauf-1.png', text:'첫 번째 스크린샷 설명을 적어 주세요.'},
        {img:'img/rauf-2.png', text:'두 번째 스크린샷 설명을 적어 주세요.'}
      ]
      */
    },
    {title:'Strictcolor', kind:'컬러 비율 별 레퍼런스 찾기 페이지', logo:STRICT_LOGO,
      color:['#ece4b8', '#ffe45c', '#ff563d'],
      side:'art', tile:'#f6f6f6', radius:.23,
      dust:['plus', 'flower'], count:22, hover:'spin',
      bg:'#fffadb', ink:'#1f1a29',
      links:[
        {name:'사이트 열기', url:'https://strictcolor.onrender.com/'}
      ],
      desc:'사용자가 설정한 컬러 수와 비율에 맞는 레퍼런스를 찾아주는 페이지입니다. \n 아주 엄격하게요!',
      zusuk:'서버 부팅을 위해 1분정도가 소요될 수 있어요. 접속 후 조금만 기다려주세요.'},
    // {title:'월척!', kind:'수족관을 키우는 독서기록 앱', logo:STRICT_LOGO,
    //   color:['#4c68b0', '#44ddff'],
    //   side:'art', tile:'#f6f6f6', radius:.23,
    //   dust:['plus', 'flower'], count:22, hover:'spin',
    //   bg:'#a8ceff', ink:'#1f1a29',
    //   links:[
    //     {name:'사이트 열기', url:'https://strictcolor.onrender.com/'}
    //   ],
    //   desc:'독서하며 수족관을 키우는 독서기록 앱입니다.\n',
    //   zusuk:'앱스토어 출시 예정'}
  ]
};

const TAU = Math.PI * 2;
let c;                                             // 현재 그리는 2D 컨텍스트

/* ───────── 2. 앱 로고 (단색 픽셀) ─────────
   # 한 글자가 픽셀 한 칸입니다. */
const LS = 1024;
const LOGOS = {
  wand: [
    '...#.....#.',
    '..#.#...###',
    '...#.....#.',
    '......#....',
    '.....###...',
    '....#.#....',
    '...###..#.#',
    '..###....#.',
    '.###....#.#',
    '###........',
    '.#.........'
  ]
};
const drawLogo = it => {
  const p = it.p, m = 6, side = LS - m * 2; it.cv.width = it.cv.height = LS; c = it.ctx;
  c.beginPath(); c.roundRect(m, m, side, side, side * (p.radius ?? .23)); c.clip();      // 둥근 네모
  if (p.tile) { c.fillStyle = p.tile; c.fillRect(0, 0, LS, LS); }
  const map = LOGOS[p.logo];
  if (map) {
    /* 원본 이미지(1250px)와 같은 자리·크기로 픽셀을 놓음 */
    const at = v => Math.round(m + v / 1250 * side);
    c.fillStyle = [].concat(p.color)[0];
    map.forEach((r, y) => [...r].forEach((v, x) => { if (v === '#') { const l = at(293 + x * 60), t = at(315 + y * 60); c.fillRect(l, t, at(353 + x * 60) - l, at(375 + y * 60) - t); } }));
    it.ready = false; return;
  }
  const im = new Image(); im.onload = () => {
    const z = Math.max(side / im.naturalWidth, side / im.naturalHeight), w = im.naturalWidth * z, h = im.naturalHeight * z;
    it.ctx.drawImage(im, (LS - w) / 2, (LS - h) / 2, w, h); it.ready = false;
  };
  im.src = p.logo;
};
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/* ───────── 3. WebGL ───────── */
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const view = $('gl');
const gl = view.getContext('webgl', {alpha: true, antialias: true, premultipliedAlpha: true});

/* 로고: 그림은 평평하게 두고, 판을 여러 겹 쌓아 두툼한 옆면을 만듭니다 */
const LOGO_V = `
attribute vec2 a;
uniform vec2 uRes, uPos, uSize; uniform vec3 uRot; uniform float uZ;
varying vec2 u;
void main(){
  u = a;
  vec3 p = vec3((a-.5)*uSize, uZ);
  p.xy = mat2(cos(uRot.z), sin(uRot.z), -sin(uRot.z), cos(uRot.z)) * p.xy;
  p.yz = mat2(cos(uRot.x), sin(uRot.x), -sin(uRot.x), cos(uRot.x)) * p.yz;
  p.xz = mat2(cos(uRot.y), -sin(uRot.y), sin(uRot.y), cos(uRot.y)) * p.xz;
  vec2 px = uPos + p.xy / (1. - p.z/(uSize.x*3.2));
  gl_Position = vec4(px.x/uRes.x*2.-1., 1.-px.y/uRes.y*2., 0., 1.);
}`;
const LOGO_F = `
precision highp float;
varying vec2 u; uniform sampler2D uArt; uniform float uA, uShade, uEdge, uFlip;
void main(){
  vec4 t = texture2D(uArt, vec2(mix(u.x, 1.-u.x, uFlip), u.y));         // 뒷면도 바로 보이게
  gl_FragColor = vec4(mix(t.rgb*uShade, vec3(.80,.82,.77)*uShade*t.a, uEdge), t.a) * uA;
}`;
/* 파티클: 점 하나하나가 원 / 막대 / 네모 / 플러스 / 꽃 */
const KINDS = ['dot', 'dash', 'square', 'plus', 'flower'];
const DUST_V = `
attribute vec4 a; attribute vec3 b;      // a: x, y, 크기, 각도   b: 투명도, 밝기, 모양 + 색 번호×10
uniform vec2 uRes; uniform float uDpr; uniform vec3 uCol[3];
varying vec4 v; varying float vPx, vKind; varying vec3 vCol;
void main(){
  v = vec4(cos(a.w), sin(a.w), b.xy); float n = floor(b.z/10. + .01); vKind = b.z - n*10.; vCol = uCol[int(n)]; vPx = a.z*uDpr*1.5;
  gl_PointSize = vPx;
  gl_Position = vec4(a.x/uRes.x*2.-1., 1.-a.y/uRes.y*2., 0., 1.);
}`;
const DUST_F = `
precision highp float;
varying vec4 v; varying float vPx, vKind; varying vec3 vCol; uniform float uA;
void main(){
  vec2 p = (gl_PointCoord-.5)*1.5; p = vec2(p.x*v.x+p.y*v.y, -p.x*v.y+p.y*v.x);
  float d = length(p) - .5;
  if (vKind > 2.5) {                                                    // 3×3 픽셀 칸으로 만든 모양
    vec2 q = abs(p); float lo = min(q.x,q.y), hi = max(q.x,q.y);
    d = max(hi - .5, lo - .16667);                                      // 플러스
    if (vKind > 3.5) d = max(d, .16667 - hi);                           // 가운데를 비우면 꽃
  }
  else if (vKind > 1.5) { vec2 q = abs(p) - .3; d = length(max(q,0.)) + min(max(q.x,q.y),0.) - .08; }
  else if (vKind > .5) { p.x -= clamp(p.x,-.45,.45); d = length(p) - .16; }
  float k = clamp(.5 - d*vPx/1.5, 0., 1.) * v.z * uA;
  gl_FragColor = vec4(mix(vCol, vec3(1.), v.w), 1.) * k;
}`;

let U = {}, shadowTex, haloTex, LOGO, DUST;
const texture = () => {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  return t;
};
const initGL = () => {
  const build = (vs, fs) => {
  const prog = gl.createProgram();
  [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(s));
    gl.attachShader(prog, s);
  });
  gl.bindAttribLocation(prog, 0, 'a'); gl.bindAttribLocation(prog, 1, 'b');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) console.error(gl.getProgramInfoLog(prog));
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) { const k = gl.getActiveUniform(prog, i).name; u[k] = gl.getUniformLocation(prog, k); }
  return {prog, u};
  };
  LOGO = build(LOGO_V, LOGO_F); DUST = build(DUST_V, DUST_F);
  LOGO.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, LOGO.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  DUST.buf = gl.createBuffer();
  gl.enableVertexAttribArray(0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.activeTexture(gl.TEXTURE0);
  const sh = document.createElement('canvas'); sh.width = sh.height = 128; c = sh.getContext('2d');
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(31,26,41,.34)'); g.addColorStop(.5, 'rgba(31,26,41,.13)'); g.addColorStop(1, 'rgba(31,26,41,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128); shadowTex = texture(); upload(sh);
  const ts = document.createElement('canvas'); ts.width = ts.height = 256; c = ts.getContext('2d');   // 로고 뒤 부드러운 그림자
  c.shadowColor = 'rgba(45,52,30,.3)'; c.shadowBlur = 34; c.shadowOffsetX = 512; c.fillStyle = '#000';
  c.beginPath(); c.roundRect(48 - 512, 48, 160, 160, 38); c.fill(); haloTex = texture(); upload(ts);
  rows.forEach(r => r.items.forEach(it => { it.tex = texture(); it.ready = false; }));
};
/* 투명 배경이 있는 그림 올리기 (줄여도 매끄럽게 밉맵 사용) */
const upload = cv => {
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  catch (e) { console.warn('이미지를 쓰려면 로컬 서버로 여세요 (예: npx serve)'); }
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
};
const use = P => { gl.useProgram(P.prog); U = P.u; gl.bindBuffer(gl.ARRAY_BUFFER, P.buf); if (P !== DUST) { gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); } gl.uniform2f(U.uRes, W, H); };

/* ───────── 4. 캐러셀 ───────── */
const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let W = 0, H = 0, now = 0, open = null, focusP = 0, deep = 0;   // deep: 상세 화면을 내린 거리(px)
const ptr = {x: -1e4, y: -1e4, dx: 0};

const rows = Object.entries(PROJECTS).map(([id, list], ri) => {
  const el = $(id), solo = list.length === 1, loop = list.length > 3, row = {el, id, solo, loop, lo: null, hi: null, pos: 1, goal: 1, v: 0, drag: null, idle: 0};
  const items = [];
  /* 3개 이하: 복제 없이 있는 만큼만. 4개 이상: 끝없이 이어지도록 6장 이상이 될 때까지 반복해서 채움 */
  for (let n = 0; loop ? items.length < 6 || n % list.length : n < list.length; n++) {
    const p = list[n % list.length], btn = document.createElement('button');
    btn.className = 'card'; btn.type = 'button';
    btn.innerHTML = '<span><b></b><small></small></span>';
    btn.querySelector('b').textContent = p.title; btn.querySelector('small').textContent = p.kind;
    if (n >= list.length) { btn.tabIndex = -1; btn.setAttribute('aria-hidden', 'true'); }
    el.append(btn);
    const cv = document.createElement('canvas');
    const it = {p, btn, cv, ctx: cv.getContext('2d'), row, i: n, seed: ri * 3.1 + n * 1.7 + .6, h: 0, turn: 1, was: false, clock: n * 7, orbit: 0, k: 0, kv: 0, mx: 0, my: 0};
    btn.addEventListener('click', () => { if (!row.moved) show(it); });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) go(row, near(row, n)); });
    if (!gl) btn.prepend(cv);
    const cs = [].concat(p.color); it.rgb = [0, 1, 2].flatMap(i => rgb(cs[i % cs.length])); it.dust = makeDust(n * 31 + 5, p); drawLogo(it);
    items.push(it);
  }
  row.items = items;
  return row;
});
/* 파티클 하나: 로고를 둘러싼 타원 위의 자리 + 깊이 + 저마다의 박자 */
function makeDust(r, p) {
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; rnd(); rnd();
  const kinds = [].concat(p.dust || 'dot').map(k => Math.max(0, KINDS.indexOf(k)));
  const hues = [].concat(p.color).length;
  return Array.from({length: p.count || 24}, (_, i) => {
    const front = i % 5 < 2, rr = Math.sqrt(.52 + rnd() * .5);           // 개수가 적어도 뭉치지 않게 고르게 배치
    return {front, rr, a: i * 2.39996 + rnd() * .5, z: rnd(), ph: rnd() * TAU, sp: .5 + rnd() * .9, big: rnd(), tone: rnd() * (hues > 1 ? .1 : .3), kind: kinds[i % kinds.length] + Math.floor(i / 3) % hues * 10};
  });
}
/* 현재 위치에서 가장 가까운 방향으로 n번째 로고까지의 목표값 */
function near(row, n) { if (!row.loop) return n; const N = row.items.length; let d = mod(n - row.goal, N); if (d > N / 2) d -= N; return row.goal + d; }
function go(row, goal) { row.goal = bound(row, Math.round(goal)); }
/* 반복하지 않는 줄은 lo~hi 안에서만 움직임 */
function bound(row, goal) { return row.loop ? goal : clamp(goal, row.lo, row.hi); }
/* 반복하지 않는 줄의 이동 범위: 넓으면 전체를 가운데에 고정, 좁으면 한 개씩 넘겨 봄 */
function fit(row, phone) {
  if (row.loop) return;
  const last = row.items.length - 1, lo = phone ? 0 : last / 2, hi = phone ? last : last / 2;
  if (lo === row.lo && hi === row.hi) return;
  row.lo = lo; row.hi = hi; row.pos = row.goal = phone ? Math.floor(last / 2) : last / 2;
  row.el.classList.toggle('solo', lo === hi);
}

const NEAR = .92;                                                      // 파티클이 퍼지는 거리 (로고 크기의 배수). 작을수록 가까움
const CAPTION = .3;                                                    // 로고와 앱 이름 사이 간격 (로고 크기의 배수). 작을수록 위로
function layout() {
  W = innerWidth; H = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  view.width = W * dpr; view.height = H * dpr;
  if (gl) gl.viewport(0, 0, view.width, view.height);
  const phone = W < 700;
  rows.forEach(r => {
    fit(r, phone);
    const b = r.el.getBoundingClientRect(); r.top = b.top; r.h = b.height; r.w = b.width;
    const room = r.h - 56 - 66;
    r.cy = 56 + (r.h - 56 - 60) / 2;
    r.slot = W / 3;                                                     // 넓은 화면은 정확히 3개
    r.s = Math.min(room * .54, r.solo || phone ? W * .4 : r.slot * .5);
    if (phone) r.slot = W / 2 + r.s * .1;                               // 좁은 화면: 양옆 로고가 화면 끝에서 잘려 40%만 보임
    r.rx = Math.min((r.solo ? W : r.slot) * .48, r.s * NEAR); r.ry = Math.min(room * .5, r.s * NEAR);
    r.items.forEach(it => { it.btn.style.width = it.btn.style.height = r.s + 'px'; it.btn.lastChild.style.top = r.s * (1 + CAPTION) + 'px'; });
  });
}

rows.forEach(row => {
  const el = row.el;
  el.addEventListener('dragstart', e => e.preventDefault());
  el.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.bar')) return; row.moved = false; row.drag = {id: e.pointerId, x: e.clientX, goal: row.pos, last: e.clientX, t: e.timeStamp, v: 0}; });
  addEventListener('pointermove', e => {
    const d = row.drag; if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!row.moved && Math.abs(dx) > 6) { row.moved = true; el.classList.add('drag'); try { el.setPointerCapture(e.pointerId); } catch {} }
    if (!row.moved) return;
    const dt = Math.max(e.timeStamp - d.t, 1); d.v = d.v * .6 + (e.clientX - d.last) / dt * .4; d.last = e.clientX; d.t = e.timeStamp;
    const to = d.goal - dx / row.slot * 1.25, inside = bound(row, to);
    row.goal = inside + Math.tanh(to - inside) * .3;                    // 끝을 넘으면 살짝 당겼다 돌아옴
  });
  const end = e => {
    const d = row.drag; if (!d || e.pointerId !== d.id) return;
    row.drag = null; el.classList.remove('drag');
    if (row.moved) { if (e.timeStamp - d.t < 80) row.goal -= clamp(d.v * 190 / row.slot, -2, 2); go(row, row.goal); setTimeout(() => row.moved = false); }
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  el.addEventListener('wheel', e => {
    const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
    if ((!row.loop && row.lo === row.hi) || e.ctrlKey || (vertical && document.documentElement.scrollHeight > H + 1)) return;
    e.preventDefault();
    row.goal = bound(row, row.goal + (vertical ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1) / row.slot * .9); row.idle = .16;
  }, {passive: false});
  el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(row, row.goal + +b.dataset.go)));
});
let lastRow = rows[0];
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' && !e.buttons) return;
  if (ptr.x > -1e3) ptr.dx += e.clientX - ptr.x; ptr.x = e.clientX; ptr.y = e.clientY;
  const r = rows.find(r => ptr.y >= r.top && ptr.y < r.top + r.h); if (r) lastRow = r;
});
addEventListener('pointerdown', e => { ptr.x = e.clientX; ptr.y = e.clientY; });
const leave = () => { ptr.x = ptr.y = -1e4; };
document.addEventListener('pointerleave', leave);
addEventListener('pointerup', e => { if (e.pointerType === 'touch') leave(); });
addEventListener('pointercancel', leave);
addEventListener('keydown', e => {
  if (open) return;
  const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!d) return;
  const row = rows.find(r => r.el.contains(document.activeElement)) || lastRow; e.preventDefault(); go(row, row.goal + d);
});

/* ───────── 매 프레임 ───────── */
let prev = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  const dt = Math.min((ms - prev) / 1000 || .016, .04); prev = ms;
  const still = calm.matches; if (!still) now += dt;
  focusP += ((open ? 1 : 0) - focusP) * (still ? 1 : 1 - Math.exp(-dt * 7)); if (!open && focusP < .002) { focusP = 0; focused = null; }
  if (gl) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
  const jobs = [];

  rows.forEach(row => {
    if (row.idle > 0 && (row.idle -= dt) <= 0 && !row.drag) go(row, row.goal);      // 휠이 멈추면 스냅
    const old = row.pos; row.pos += (row.goal - row.pos) * (still ? 1 : 1 - Math.exp(-dt * 7.5));
    const v = still ? 0 : clamp(-(row.pos - old) * row.slot / dt / 1700, -1, 1);
    row.v += (v - row.v) * (1 - Math.exp(-dt * 12));
    const N = row.items.length;
    row.items.forEach(it => {
      const off = row.loop ? mod(it.i - row.pos + N / 2, N) - N / 2 : it.i - row.pos;
      let x = W / 2 + off * row.slot, y = row.top + row.cy, w = row.s, a = 1;
      const seen = Math.abs(x - W / 2) < W / 2 + row.rx * 1.3;
      it.btn.style.transform = `translate3d(${x - w / 2}px,${row.cy - w / 2}px,0)`;
      it.btn.style.visibility = seen ? '' : 'hidden';
      /* 화면 밖 로고도 Tab으로 닿을 수 있도록 */
      if (!seen && it.i < N && it.btn.tabIndex === 0) it.btn.style.visibility = 'visible';
      const mine = it === focused;
      if (focusP) {
        const f = focusP, wide = W >= 700;
        if (mine) {
          const size = wide ? Math.min(H * .38, W * .25) : Math.min(H * .235, W * .5), tx = wide ? W * .29 : W / 2, ty = wide ? H / 2 : H * .305;
          if (open) deep = $('work').scrollTop;
          x += (tx - x) * f; y += (ty - deep - y) * f;                  // 상세 화면을 내리면 그림도 함께 올라감
          w += (size - w) * f;
        } else a = Math.max(0, 1 - f * 1.8);
      }
      if ((!seen && !mine) || a <= 0) return;

      /* 마우스 호버 + 스프링 */
      const lx = (ptr.x - x) / w + .5, ly = (ptr.y - y) / w + .5;
      const m = .08, over = !still && lx > -m && lx < 1 + m && ly > -m && ly < 1 + m && (!open || mine);
      if (it.p.hover === 'spin' && over && !it.was && it.turn >= 1 && !row.moved) it.turn = 0;      // 올리는 순간 한 바퀴
      it.was = over; it.turn = still ? 1 : Math.min(1, it.turn + dt / 1.15);
      it.clock += still ? 0 : dt * (1 + it.h * 2.2); it.orbit += still ? 0 : dt * it.h * .75;
      const lively = over ? 1 : mine && open && !still ? .55 : 0;
      it.h += (lively - it.h) * (1 - Math.exp(-dt * 8));
      if (over && !row.drag) it.kv += clamp(ptr.dx, -60, 60) * .02;
      const far = ptr.x < -1e3, g = 1 - Math.exp(-dt * 7);
      it.mx += ((far ? 0 : clamp((ptr.x - x) / (w * .8), -1, 1)) - it.mx) * g;
      it.my += ((far ? 0 : clamp((ptr.y - y) / (w * .7), -1, 1)) - it.my) * g;
      if (!still) {
        const vel = open ? 0 : row.v;
        it.kv += ((vel * 1.1 - it.k) * 85 - it.kv * 5.5) * dt; it.k = clamp(it.k + it.kv * dt, -1.1, 1.1);
      }
      jobs.push({it, x, y, w, a, mine});
    });
  });
  ptr.dx = 0;
  jobs.sort((a, b) => a.mine - b.mine).forEach(paintLogo);
}

/* 로고 + 파티클 */
const THICK = .2;                                                      // 로고 두께 (로고 크기의 배수)
const TILT = 0;                                                        // 평소 기울기. 0 = 정면, 1 = 비스듬히 (옆면이 보임)
const LAYERS = 48, NB = 7;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function paintLogo(j) {
  const {it, w: S} = j, {row, h: e} = it, z = S / row.s, t = it.clock;
  if (!gl) return;
  const turn = ease(it.turn), burst = Math.sin(Math.PI * it.turn);      // 회전 중일 때 파티클이 밀려남
  /* 두둥실: 떠오른 채로 천천히 오르내림 */
  const lift = e * (S * .13 + Math.sin(now * 2.1 + it.seed) * S * .045), X = j.x + e * Math.sin(now * 1.3 + it.seed) * S * .02, Y = j.y - lift;

  /* 상세 화면에서는 글을 가리지 않게 폭을 줄임 */
  const fp = j.mine ? focusP : 0, mix = (a, b) => a + (b - a) * fp, wide = W >= 700;
  const RX = mix(row.rx * z, wide ? Math.min(row.rx * z, W * .21) : Math.min(row.rx * z, W * .44)), RY = mix(row.ry * z, wide ? row.ry * z : Math.min(row.ry * z, H * .24)), low = mix(Math.min(RY, S * (.4 + CAPTION)), RY), foot = j.y + low;   // 아래쪽 파티클은 글자를 가리지 않게 덜 퍼짐
  const buf = it.buf || (it.buf = new Float32Array(it.dust.length * NB));
  const dust = front => {
    let n = 0; const few = W < 700;
    it.dust.forEach((d, i) => {
      if (d.front !== front || (few && i % 3 === 2)) return;
      const a = d.a + it.orbit * (.5 + d.z * .8), r = d.rr * (1 + e * .1 * Math.sin(t * .5 + d.ph) + burst * .22);
      const amp = S * (.022 + e * .1) * (.6 + d.z * .8);                // 평소엔 살짝, 호버하면 크게
      let x = j.x + Math.cos(a) * RX * r + Math.sin(t * d.sp + d.ph) * amp + it.k * S * (.12 + d.z * .4);
      let y = j.y + Math.sin(a) * (Math.sin(a) > 0 ? low : RY) * r + Math.cos(t * d.sp * .83 + d.ph * 2) * amp;
      const dx = x - ptr.x, dy = y - ptr.y, q = Math.hypot(dx, dy) + .01, push = e * S * .2 * Math.exp(-q * q / (S * S * .12));
      x += dx / q * push; y += dy / q * push;
      const size = S * (.075 + d.big * .075) * (front ? 1.1 : .9) * (1 + e * .25);
      buf.set([x, y, size, Math.sin(t * d.sp + d.ph) * (.06 + e * .3) + it.k * .6, (front ? 1 : .8) * j.a * clamp((foot - y) / (S * .08) + .6, 0, 1), d.tone, d.kind], n++ * NB);
    });
    use(DUST); gl.bufferData(gl.ARRAY_BUFFER, buf.subarray(0, n * NB), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, NB * 4, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, NB * 4, 16);
    gl.uniform1f(U.uDpr, view.width / W); gl.uniform3fv(U['uCol[0]'], it.rgb); gl.uniform1f(U.uA, 1);
    gl.drawArrays(gl.POINTS, 0, n);
  };
  dust(false);

  use(LOGO); gl.activeTexture(gl.TEXTURE0);
  const plate = (x, y, w, h, rx, ry, rz, dz, shade, al, edge = 0, back = 0) => {
    gl.uniform1f(U.uEdge, edge); gl.uniform1f(U.uFlip, back);
    gl.uniform2f(U.uPos, x, y); gl.uniform2f(U.uSize, w, h); gl.uniform3f(U.uRot, rx, ry, rz); gl.uniform1f(U.uZ, dz); gl.uniform1f(U.uShade, shade); gl.uniform1f(U.uA, al);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  gl.bindTexture(gl.TEXTURE_2D, shadowTex);                              // 떠오를수록 작고 옅어지는 그림자
  plate(j.x, j.y + S * .62, S * (1 - e * .25), S * .17, 0, 0, 0, 0, 1, j.a * (.9 - e * .35));

  gl.bindTexture(gl.TEXTURE_2D, it.tex);
  if (!it.ready) { upload(it.cv); it.ready = true; }
  const ry = turn * TAU - .34 * TILT + it.mx * e * .38 + it.k * .5, rx = .24 * TILT - it.my * e * .3, rz = e * Math.sin(now * 1.6 + it.seed) * .05 + it.k * .12;
  const size = S * (1 + e * .05), thick = S * THICK, flip = Math.cos(ry) < 0;
  gl.bindTexture(gl.TEXTURE_2D, haloTex);
  plate(X, Y + S * .05, size * 1.6, size * 1.6, rx, ry, rz, 0, 1, j.a);
  gl.bindTexture(gl.TEXTURE_2D, it.tex);
  const art = it.p.side === 'art';                                      // 그림 색을 옆면까지 (속까지 같은 색인 블록처럼)
  for (let i = 0; i < LAYERS; i++) {
    const f = (flip ? LAYERS - 1 - i : i) / (LAYERS - 1), face = i === LAYERS - 1;
    const round = size * (1 - .05 * Math.pow(Math.abs(f * 2 - 1), 5));  // 앞뒤 모서리를 살짝 굴림
    const side = .86 + .22 * Math.pow(flip ? 1 - f : f, 2);             // 앞쪽일수록 밝은 옆면
    plate(X, Y, round, round, rx, ry, rz, (f - .5) * thick, face ? 1 - Math.abs(Math.sin(turn * TAU)) * .08 : art ? side * .9 : side, j.a, face || art ? 0 : 1, flip && !art ? 1 : 0);
  }
  dust(true);
}

/* ───────── 5. 상세 화면 ───────── */
let focused = null;
function show(it) {
  const p = it.p; focused = open = it;
  $('wTitle').textContent = p.title; $('wKind').textContent = p.kind; $('wDesc').textContent = p.desc;
  $('wZusuk').textContent = p.zusuk || ''; $('wZusuk').hidden = !p.zusuk;
  fillLinks(p);
  fillMore(p);
  /* 로고가 돋보이도록 배경은 살짝 다른 톤 */
  $('sheet').style.background = `color-mix(in srgb, ${p.bg} 80%, ${/^#f/i.test(p.ink) ? '#000' : '#fff'})`; $('sheet').classList.add('on'); $('work').style.color = p.ink;
  it.kv += 3; if (p.hover === 'spin' && !calm.matches) it.turn = 0; $('work').showModal(); $('work').scrollTop = deep = 0; fitLinks();
}
/* 설명 아래 링크 버튼 (최대 4개) */
function fillLinks(p) {
  const list = (p.links || (p.link ? [{name: '열어보기', url: p.link}] : [])).slice(0, 4);
  $('wLinks').replaceChildren(...list.map(l => {
    const a = document.createElement('a');
    a.className = 'pill'; a.textContent = l.name;
    if (l.url) { a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; } else a.setAttribute('aria-disabled', 'true');
    return a;
  }));
  $('wLinks').hidden = !list.length; $('wNote').hidden = !!list.length;
}
/* 좁은 화면: 링크 버튼이 한 줄에 들어갈 때까지 여백과 글자를 조금씩 줄임. 최소 크기로도 안 되면 두 줄 */
const LINK_MIN = .66;                                                  // 글자를 줄이는 한계 (15px의 배수, 약 10px)
function fitLinks() {
  const box = $('wLinks'); if (!open || box.hidden) return;
  box.classList.remove('wrap');
  if (innerWidth >= 700) { box.style.removeProperty('--k'); box.style.removeProperty('--gap'); return; }   // 넓은 화면은 원래 크기로 두 줄
  for (let k = 1; ; k -= .02) {
    box.style.setProperty('--k', Math.max(k, LINK_MIN));
    box.style.setProperty('--gap', Math.max(.45, 1 - (1 - k) * 3));      // 여백을 글자보다 먼저 줄임
    if (box.scrollWidth <= box.clientWidth) return;
    if (k <= LINK_MIN) { box.classList.add('wrap'); return; }
  }
}
addEventListener('resize', fitLinks);
document.fonts?.addEventListener('loadingdone', fitLinks);
/* 아래로 내리면 나오는 스크린샷과 설명 */
function fillMore(p) {
  const list = p.more || [], box = $('wMore');
  box.replaceChildren(...list.map((m, i) => {
    const fig = document.createElement('figure');
    if (m.img !== undefined) {
      const im = new Image();
      im.alt = m.text ? '' : `${p.title} 스크린샷 ${i + 1}`;
      const lost = () => { const d = document.createElement('div'); d.className = 'lost'; d.textContent = m.img ? '이미지 없음: ' + m.img : '이미지 없음'; im.replaceWith(d); };
      im.onerror = lost; fig.append(im); if (m.img) im.src = m.img; else lost();
    }
    if (m.text) { const t = document.createElement('figcaption'); t.textContent = m.text; fig.append(t); }
    fig.classList.toggle('pair', m.img !== undefined && !!m.text);
    return fig;
  }));
  box.hidden = $('wDown').hidden = !list.length;
}
/* 마우스로 잡고 끌어서 스크롤 (터치는 브라우저 기본 동작) */
let pull = null, pulled = false;
$('work').addEventListener('dragstart', e => e.preventDefault());
$('work').addEventListener('pointerdown', e => {
  pulled = false; const el = $('work');
  if (e.pointerType !== 'mouse' || e.button || e.clientX >= el.clientWidth) return;
  pull = {id: e.pointerId, y: e.clientY, top: el.scrollTop};
});
addEventListener('pointermove', e => {
  if (!pull || e.pointerId !== pull.id) return;
  const dy = e.clientY - pull.y;
  if (!pulled && Math.abs(dy) > 6) { pulled = true; $('work').classList.toggle('drag', !$('wMore').hidden); }
  if (pulled) $('work').scrollTop = pull.top - dy;
});
const letGo = () => { pull = null; $('work').classList.remove('drag'); };
addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
$('work').addEventListener('click', e => { if (pulled) { e.preventDefault(); e.stopPropagation(); pulled = false; } }, true);   // 끌고 나서 놓을 때 눌리지 않게
$('wDown').addEventListener('click', () => $('wMore').scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
$('work').addEventListener('close', () => { open = null; $('sheet').classList.remove('on'); });
$('work').addEventListener('click', e => { if (e.target === $('work') || e.target.classList.contains('hero')) $('work').close(); });
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));

/* ───────── 시작 ───────── */
if (gl) {
  initGL();
  view.addEventListener('webglcontextlost', e => e.preventDefault());
  view.addEventListener('webglcontextrestored', () => { initGL(); layout(); });
}
layout();
addEventListener('resize', layout);
addEventListener('scroll', layout, {passive: true});
/* 상세 화면 제목 글꼴을 미리 받아 둠 */
document.fonts?.load('40px "Gasoek One"', rows.flatMap(r => r.items.map(it => it.p.title)).join('')).catch(() => {});
requestAnimationFrame(frame);
}
