// 도움말 그림의 빨간 네모나 번호를 누르면 그 설명을 바로 곁에 띄운다(2027-01-02 코스카님 지시).
// - 누른 네모만 밝게 두고 그림의 나머지는 어둡게 덮는다. 설명에서 네모까지 휜 화살표를 그린다.
// - 쪽이 열리면 보이는 그림의 1번 설명을 미리 띄우고, 그림 위에 누르라는 글을 둔다. 번호 설명은 접어 둔다.
// - 상자나 다른 곳을 누르면 사라진다. 글은 그림 아래의 번호 설명에서 가져오므로 글은 각 쪽(html)에서만 고친다.
// - 그림을 바꾸면 아래 표의 자리도 함께 바꾼다. 이 파일을 부르는 줄을 쪽에서 지우면 예전 방식으로 돌아간다.
(function () {
// 그림 번호: [그림 폭, 그림 높이, {설명 번호: [네모 왼쪽, 위, 오른쪽, 아래, 번호 가운데 가로, 세로, 모서리 둥글기]}]
var SPOTS = {
"01":[808,1336,{1:[52,406,756,978,58,410,17],2:[52,1196,756,1288,58,1200,18]}],
"02":[808,1256,{1:[52,1116,756,1208,58,1119,17],2:[52,802,756,894,58,806,18]}],
"03":[808,1176,{1:[104,738,704,850,110,742,17],2:[102,390,412,670,108,394,18]}],
"04":[808,1576,{1:[44,100,136,192,130,188,17],2:[44,208,136,300,50,212,19],3:[44,316,136,408,50,319,17],4:[148,104,664,188,154,108,17],5:[676,100,768,192,682,104,17],6:[676,208,768,300,762,211,17],7:[676,316,768,408,761,320,18],8:[44,1436,136,1528,50,1440,17],9:[676,1328,768,1420,762,1332,19],10:[676,1436,768,1528,762,1440,18],11:[44,1328,136,1420,49,1332,18]}],
"05":[808,1056,{1:[236,104,296,256,242,108,17],2:[122,876,290,980,128,880,19],3:[292,708,460,812,297,712,17],4:[458,486,626,590,463,586,18],5:[322,346,410,434,328,350,17]}],
"06":[808,1216,{1:[44,136,652,208,50,140,18],2:[44,220,652,332,49,224,20],3:[44,336,652,448,50,339,18],4:[44,452,652,564,50,456,18],5:[44,568,652,680,50,572,18],6:[44,684,652,796,49,688,18],7:[44,800,652,912,50,804,18],8:[44,916,652,1028,49,920,17],9:[548,50,636,140,629,54,20]}],
"07":[808,1496,{1:[66,350,630,454,72,354,17],2:[58,450,638,654,64,454,19]}],
"08":[808,1318,{1:[94,202,714,364,100,206,17],2:[94,466,290,612,100,470,18],3:[302,484,714,612,308,488,17],4:[94,640,714,732,100,644,17],5:[94,816,714,1052,100,820,17]}],
"09":[808,1270,{1:[92,586,716,1070,98,590,17],2:[526,430,698,514,532,434,18]}],
"10":[808,1402,{1:[94,564,324,648,100,568,17],2:[92,702,716,1202,98,706,19]}],
"11":[808,860,{1:[94,202,714,382,99,206,17],2:[94,474,714,562,100,478,19],3:[586,670,714,762,592,673,17]}],
"12":[808,1280,{1:[114,422,698,502,692,426,17],2:[114,568,698,700,120,695,17]}],
"13":[808,1650,{1:[114,230,698,310,692,234,17],2:[114,320,698,540,120,536,17],3:[114,596,698,728,120,724,18],4:[94,926,714,1088,100,930,17],5:[586,1460,714,1552,592,1464,17],6:[94,1260,714,1352,100,1264,17]}],
"14":[808,1126,{1:[114,310,698,422,119,313,17],2:[114,594,698,820,120,598,19]}],
"15":[808,1616,{1:[74,190,734,318,80,194,17],2:[70,370,738,602,76,374,19],3:[72,668,736,896,78,672,17],4:[184,1062,540,1134,534,1066,17],5:[184,1176,538,1212,534,1179,16],6:[528,1368,620,1460,533,1372,17],7:[624,440,716,532,630,444,18]}],
"16":[808,1204,{1:[74,274,734,390,80,278,17],2:[74,474,734,590,80,478,18],3:[74,646,734,762,80,650,17],4:[74,846,734,962,80,850,17],5:[74,990,734,1106,80,994,17]}],
"17":[808,1576,{1:[144,100,668,192,150,104,17],2:[316,645,360,756,321,648,18],3:[358,1146,466,1246,460,1150,18],4:[256,1396,396,1536,262,1400,17],5:[416,1396,556,1536,550,1400,17],6:[676,1436,768,1528,682,1439,17]}],
"18":[808,1216,{1:[544,396,772,616,766,400,17],2:[544,644,772,864,766,648,17],3:[144,56,668,148,150,60,17]}],
"19":[808,1096,{1:[580,372,777,568,772,376,18],2:[676,272,769,364,762,275,17]}],
"20":[808,1520,{1:[74,850,734,1094,80,854,17]}],
"21":[808,1188,{1:[94,202,714,334,100,206,17],2:[586,998,714,1090,592,1002,18]}],
"22":[808,1556,{1:[148,1264,322,1348,154,1344,18],2:[318,1264,494,1348,324,1268,19],3:[490,1264,664,1348,496,1268,17],4:[676,372,768,740,761,375,17]}],
"23":[808,1496,{1:[114,226,698,282,691,230,17],2:[114,334,698,382,691,338,19],3:[114,388,698,480,120,392,17],4:[114,688,698,868,120,692,17],5:[124,1028,396,1120,129,1032,17]}],
"24":[808,804,{1:[94,202,714,294,100,205,17],2:[94,354,714,446,100,358,18]}],
"25":[808,880,{1:[94,398,714,578,100,402,17],2:[586,690,714,782,592,694,18]}],
"26":[808,1180,{1:[114,226,698,298,120,230,17],2:[114,306,698,378,120,310,18],3:[114,386,698,458,120,390,17],4:[114,550,698,686,120,682,17],5:[114,778,698,914,120,910,18]}],
"27":[808,1132,{1:[114,224,698,372,120,368,17],2:[114,580,698,864,120,584,18]}],
"28":[808,1150,{1:[94,202,714,364,100,205,17],2:[94,420,714,812,100,424,18],3:[94,868,714,948,100,872,17]}],
"29":[808,1784,{1:[94,202,714,818,100,205,17],2:[114,1144,698,1236,120,1148,18],3:[114,1284,698,1376,120,1288,17],4:[114,1424,698,1516,120,1428,17]}],
"30":[808,1336,{1:[144,100,668,192,150,104,17],2:[150,730,662,810,155,734,18],3:[404,1030,662,1110,410,1034,17],4:[336,448,476,588,342,452,17]}],
"31":[808,876,{1:[590,106,670,186,596,109,17],2:[682,106,762,186,756,182,17]}],
"32":[808,2326,{1:[94,202,714,438,100,206,17],2:[94,708,714,910,99,712,19],3:[120,1416,688,1562,126,1420,17],4:[120,1572,688,1718,126,1576,18],5:[110,1728,698,1966,116,1732,17],6:[480,2136,714,2228,486,2140,17]}],
"33":[808,1556,{1:[302,1074,374,1146,308,1078,17],2:[234,414,394,506,240,418,19],3:[398,414,738,506,403,417,17],4:[70,414,230,506,76,418,17]}],
"34":[808,720,{1:[92,188,716,428,98,191,17],2:[392,530,578,622,398,534,19]}],
"35":[808,2392,{1:[94,412,714,500,100,416,17],2:[110,1002,698,1192,116,1006,19],3:[94,1622,714,1714,100,1626,17]}],
"36":[808,1104,{1:[90,302,718,380,96,306,17],2:[108,426,292,518,114,430,19],3:[90,636,718,714,96,640,17],4:[82,782,726,874,88,786,17]}],
"37":[808,984,{1:[80,252,728,484,85,256,16],2:[108,368,236,460,114,372,19]}],
"38":[808,1876,{1:[80,972,616,1084,86,976,17],2:[80,1080,616,1192,86,1084,20],3:[80,1188,616,1300,86,1192,18],4:[80,1296,616,1400,86,1300,17]}],
"39":[808,1096,{1:[42,94,766,234,48,98,17],2:[42,290,766,430,48,294,18],3:[626,310,734,410,632,314,16]}],
"40":[808,980,{1:[518,90,638,174,524,94,18],2:[82,310,726,822,87,314,19],3:[82,206,726,298,87,210,18]}],
"41":[808,958,{1:[94,202,714,528,100,206,17],2:[114,604,698,684,692,608,17]}],
"42":[808,1776,{1:[66,814,630,894,72,818,17],2:[66,954,630,1058,71,957,20],3:[66,1054,630,1158,71,1058,18],4:[66,1154,630,1258,72,1158,17],5:[66,1254,630,1358,71,1258,17],6:[66,1354,630,1458,71,1358,17]}],
"43":[808,1080,{1:[74,506,734,922,80,510,17],2:[74,298,734,450,80,302,19]}],
"44":[808,1652,{1:[114,226,698,370,120,366,17],2:[114,528,698,716,120,532,18],3:[114,810,698,954,120,950,18],4:[114,1112,698,1204,120,1116,17]}],
"45":[808,996,{1:[114,226,698,370,120,366,17],2:[114,636,698,728,120,640,18]}],
"46":[808,1336,{1:[398,1042,510,1154,504,1046,17],2:[666,322,778,434,772,326,17],3:[196,682,616,774,201,770,18],4:[408,822,616,914,414,826,17]}],
"47":[808,876,{1:[114,226,698,370,120,366,17]}],
"48":[808,2042,{1:[90,302,718,464,96,306,17],2:[90,716,718,836,96,720,19],3:[90,1088,718,1290,96,1092,17],4:[90,1542,718,1784,96,1546,17],5:[108,502,700,594,114,505,17]}],
"49":[808,1040,{1:[48,144,220,228,54,148,17],2:[58,526,750,646,63,530,19]}],
"50":[808,1656,{1:[66,1046,630,1150,71,1050,17],2:[66,1146,630,1250,71,1149,20],3:[66,1246,630,1350,71,1250,18],4:[66,1346,630,1450,72,1350,17],5:[66,1446,630,1550,72,1450,17]}],
"51":[808,840,{1:[94,202,402,286,100,205,17],2:[406,202,714,286,412,206,19]}],
"52":[808,1816,{1:[548,50,636,138,629,54,17],2:[548,948,616,1016,553,1012,17],3:[550,706,618,774,612,710,18]}],
"53":[808,1816,{1:[66,930,630,1034,71,934,17],2:[66,1030,630,1134,71,1033,20],3:[66,1130,630,1234,72,1134,18],4:[66,1230,630,1334,71,1233,17],5:[66,1330,630,1434,71,1334,17],6:[66,1430,630,1534,72,1434,17]}],
"54":[808,1556,{1:[66,582,630,686,72,586,17],2:[66,682,630,786,71,686,19],3:[66,822,630,926,72,826,17]}]
};
var css = document.createElement('style');
css.textContent = '.wrap{position:relative;max-width:404px;margin:0 auto}'
  + '.hot{position:absolute;padding:0;border:0;background:transparent;cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}'
  + '.hot.c{border-radius:50%}.over{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}'
  + '.pop{position:absolute;z-index:5;width:max-content;max-width:min(270px,94%);background:#fff;border:1px solid #2E7D32;border-radius:8px;padding:9px 12px;box-shadow:0 4px 14px rgba(0,0,0,.35);font-size:15px;line-height:1.5;cursor:pointer}'
  + '.hint{padding:8px 14px;font-weight:700;color:#C62828;text-align:center}'
  + '.more{margin-bottom:10px}.more summary{cursor:pointer;list-style:none;text-align:center;font-weight:700;color:#1B3A93;background:linear-gradient(#fff,#E9F0F6)}'
  + '.more summary::-webkit-details-marker{display:none}.more summary:after{content:" ▼"}.more[open] summary:after{content:" ▲"}'
  + '.pop b{display:block;color:#2E7D32}'
  + '.go{display:block;margin:5px -5px -3px auto;padding:3px 8px;border:1px solid #A5CFA8;border-radius:6px;background:#F1F8F1;color:#2E7D32;font:600 12px/1.5 system-ui,sans-serif;cursor:pointer}'
  + '.n .go{float:right;margin:-2px -4px 4px 8px}';
document.head.appendChild(css);

// 그림 아래의 번호 설명을 접는 칸에 넣는다.
function fold(pic) {
  var more = document.createElement('details');
  more.className = 'more';
  more.innerHTML = '<summary class="box">번호별 자세한 설명 모두 보기</summary>';
  while (pic.nextElementSibling && pic.nextElementSibling.classList.contains('n')) {
    var row = pic.nextElementSibling;
    // 도움말 찾기가 이 이름으로 찾아온다.
    row.id = 'n' + pic.querySelector('img').getAttribute('src').replace(/^.*\/|\.webp.*$/g, '') + '-' + row.querySelector('i').textContent;
    row.querySelector('div').insertAdjacentHTML('afterbegin', '<button type="button" class="go">그림으로 가기</button>');
    more.appendChild(row);
  }
  pic.after(more);
  var hint = document.createElement('div');
  hint.className = 'box hint';
  hint.textContent = '빨간 네모를 누르면 설명이 나옵니다';
  pic.before(hint);
}

// 번호가 [n]인 짧은 설명. 자세한 글(.l)은 그림 아래에만 보인다.
function textOf(wrap, n) {
  var rows = wrap.parentNode.nextElementSibling.querySelectorAll('.n');
  for (var i = 0; i < rows.length; i++)
    if (rows[i].querySelector('i').textContent === n) {
      var text = rows[i].querySelector('div').cloneNode(true);
      text.querySelectorAll('.l,.go').forEach(function (e) { e.remove(); });
      return text.innerHTML;
    }
  return '';
}

document.querySelectorAll('.pic img').forEach(function (img) {
  var spot = SPOTS[img.getAttribute('src').replace(/^.*\/|\.webp.*$/g, '')];
  if (!spot) return;
  var wrap = document.createElement('div');
  wrap.className = 'wrap';
  wrap.spot = spot;
  img.parentNode.insertBefore(wrap, img);
  wrap.appendChild(img);
  fold(wrap.parentNode);
  function add(n, x0, y0, x1, y1, round) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = round ? 'hot c' : 'hot';
    b.dataset.n = n;
    if (round) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); } else b.setAttribute('aria-label', n + '번 설명');
    b.style.cssText = 'left:' + x0 / spot[0] * 100 + '%;top:' + y0 / spot[1] * 100 + '%;width:' + (x1 - x0) / spot[0] * 100 + '%;height:' + (y1 - y0) / spot[1] * 100 + '%';
    wrap.appendChild(b);
  }
  var ns = Object.keys(spot[2]);
  ns.forEach(function (n) { var p = spot[2][n]; add(n, p[0], p[1], p[2], p[3], false); });
  ns.forEach(function (n) { var p = spot[2][n]; add(n, p[4] - 22, p[5] - 22, p[4] + 22, p[5] + 22, true); });
});

var pop = null, box = null;
function close() {
  if (pop) pop.parentNode.querySelectorAll('.over,.pop').forEach(function (e) { e.remove(); });
  pop = box = null;
}

// 누른 네모와 그 번호는 그대로 두고, 다른 네모는 살짝만, 네모가 없는 곳은 많이 어둡게 덮는다. 누른 네모에는 가는 녹색 선을 두른다.
function shade(wrap, n) {
  var W = wrap.spot[0], H = wrap.spot[1], all = wrap.spot[2], p = all[n];
  var whole = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  var hole = '<rect x="' + (p[0] + 2) + '" y="' + (p[1] + 2) + '" width="' + (p[2] - p[0] - 4) + '" height="' + (p[3] - p[1] - 4) + '" rx="' + (p[6] - 2) + '"';
  function dot(q, color) { return '<circle cx="' + q[4] + '" cy="' + q[5] + '" r="20" fill="' + color + '"/>'; }
  // 덮개를 이만큼만 남긴다(흰색이면 다 덮고 검은색이면 덮지 않는다).
  var HALF = '#555', rest = '', dim = '', line = '';
  Object.keys(all).forEach(function (k) {
    var q = all[k];
    line += dot(q, '#000');
    if (k !== n) rest += '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + (q[2] - q[0]) + '" height="' + (q[3] - q[1]) + '" rx="' + q[6] + '" fill="' + HALF + '"/>';
    // 네모 안쪽에 통째로 든 다른 번호는 밝게 둔다.
    if (k !== n && !(q[4] > p[0] + 20 && q[4] < p[2] - 20 && q[5] > p[1] + 20 && q[5] < p[3] - 20)) dim += dot(q, HALF);
  });
  wrap.querySelector('img').insertAdjacentHTML('afterend', '<svg class="over" aria-hidden="true" viewBox="0 0 ' + W + ' ' + H + '">'
    + '<mask id="dim" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '">' + whole + rest + hole + ' fill="#000"/>' + dim + dot(p, '#000') + '</mask>'
    + '<mask id="line" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '">' + whole + line + '</mask>'
    + '<rect x="24" y="28" width="' + (W - 48) + '" height="' + (H - 56) + '" fill-opacity=".5" mask="url(#dim)"/>'
    + hole + ' fill="none" stroke="#2E7D32" stroke-width="2.8" mask="url(#line)"/></svg>');
}

// 설명(a)에서 네모(e)로 한 번만 살짝 휜 화살표. c는 휘는 쪽이다. 왼쪽 위는 밝게, 반대쪽은 짙게 칠해 도톰해 보이게 한다.
function arrow(wrap, a, c, e) {
  var left = [], mid = [], right = [], u;
  for (var i = 0; i <= 24; i++) {
    var t = i / 24, k = 1 - t, h = 0.9 + 1.3 * t;
    var x = k * k * a[0] + 2 * k * t * c[0] + t * t * e[0], y = k * k * a[1] + 2 * k * t * c[1] + t * t * e[1];
    var dx = k * (c[0] - a[0]) + t * (e[0] - c[0]), dy = k * (c[1] - a[1]) + t * (e[1] - c[1]), d = Math.hypot(dx, dy);
    u = [dx / d, dy / d];
    left.push([x + u[1] * h, y - u[0] * h]);
    mid.push([x, y]);
    right.unshift([x - u[1] * h, y + u[0] * h]);
  }
  function at(f, r) { return [e[0] + u[0] * f - u[1] * r, e[1] + u[1] * f + u[0] * r]; }
  function path(list) { return '<path d="M' + list.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z" '; }
  var tip = at(9, 0), l = at(-2.3, -6.4), r = at(-2.3, 6.4);
  var dark = u[1] - u[0] > 0 ? left.concat([l, tip], mid.slice().reverse()) : mid.concat([tip, r], right);
  wrap.insertAdjacentHTML('beforeend', '<svg class="over" aria-hidden="true" style="z-index:6;filter:drop-shadow(1.5px 2.5px 1.5px rgba(0,0,0,.55))">'
    + '<linearGradient id="lit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#C4F2C8"/><stop offset="1" stop-color="#8AD890"/></linearGradient>'
    + '<linearGradient id="deep" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4CAF50"/><stop offset="1" stop-color="#2F8F38"/></linearGradient>'
    + path(left.concat([l, tip, r], right)) + 'fill="url(#lit)"/>' + path(dark) + 'fill="url(#deep)"/></svg>');
}

function open(target) {
  var wrap = target.parentNode;
  box = target;
  shade(wrap, box.dataset.n);
  pop = document.createElement('div');
  pop.className = 'pop';
  pop.setAttribute('role', 'status');
  pop.innerHTML = textOf(wrap, box.dataset.n) + '<button type="button" class="go">자세한 설명 보기</button>';
  wrap.appendChild(pop);
  var W = wrap.clientWidth, w = pop.offsetWidth, h = pop.offsetHeight, gap = 40;
  var l = box.offsetLeft, t = box.offsetTop, bw = box.offsetWidth, bh = box.offsetHeight;
  var top = wrap.getBoundingClientRect().top;
  var x = Math.max(0, Math.min(l + bw / 2 - w / 2, W - w)), y;
  // 화살표 끝이 닿을 가로 자리와 설명에서 나오는 자리
  var tx = Math.max(x + 14, Math.min(l + bw / 2 + (bw > 90 ? 20 : 0), x + w - 14));
  var side = tx - 35 >= x + 12 ? -1 : 1;
  // 아래, 위, 옆 차례로 화면에 다 들어가는 곳에 둔다. 아무 데도 안 들어가면 네모 안 아래쪽에 겹쳐 두고 화살표는 그리지 않는다.
  if (top + t + bh + gap + h <= innerHeight) {
    y = t + bh + gap;
    arrow(wrap, [tx + side * 35, y], [tx + side * 5.5, y - 10], [tx, t + bh + 12]);
  } else if (top + t - gap - h >= 0) {
    y = t - gap - h;
    arrow(wrap, [tx + side * 35, y + h], [tx + side * 5.5, y + h + 10], [tx, t - 12]);
  } else {
    y = Math.max(-top, Math.min(t + bh / 2 - h / 2, innerHeight - top - h));
    var ty = Math.max(y + 14, Math.min(t + bh / 2, y + h - 14)), s = ty + 24 <= y + h - 10 ? 1 : -1;
    if (l + bw + gap + w <= W) { x = l + bw + gap; arrow(wrap, [x, ty + s * 24], [x - 10, ty + s * 4], [l + bw + 12, ty]); }
    else if (l - gap - w >= 0) { x = l - gap - w; arrow(wrap, [x + w, ty + s * 24], [x + w + 10, ty + s * 4], [l - 12, ty]); }
    else y = innerHeight - top - h - 9;
  }
  pop.style.left = x + 'px';
  pop.style.top = y + 'px';
}
// 그 그림의 접힌 칸을 펴고, 누르던 번호의 자세한 설명으로 옮겨 간다.
function goLong(wrap, n) {
  var more = wrap.parentNode.nextElementSibling;
  more.open = true;
  more.querySelectorAll('.n').forEach(function (row) {
    if (row.querySelector('i').textContent === n) row.scrollIntoView();
  });
}
document.addEventListener('click', function (e) {
  var go = e.target.closest('.go'), row = go && go.closest('.n');
  if (row) {
    // 그림의 그 번호로 돌아가 풍선 설명을 띄운다.
    var spot = row.parentNode.previousElementSibling.querySelector('.hot[data-n="' + row.querySelector('i').textContent + '"]');
    close();
    spot.scrollIntoView({ block: 'center' });
    open(spot);
    return;
  }
  if (go) {
    var wrap = box.parentNode, n = box.dataset.n;
    close();
    goLong(wrap, n);
    return;
  }
  var hot = e.target.closest('.hot'), was = box;
  if (hot) hot = hot.parentNode.querySelector('.hot[data-n="' + hot.dataset.n + '"]');
  close();
  if (hot && hot !== was) open(hot);
});
// 주소창이 숨을 때는 높이만 바뀌므로 닫지 않는다.
var width = innerWidth;
addEventListener('resize', function () { if (innerWidth !== width) { width = innerWidth; close(); } });

// 쪽이 열리면 지금 보이는 그림의 1번 설명을 미리 띄운다. 1번이 화면 밖이면 보이는 것 가운데 첫 번호를 띄운다.
function showFirst() {
  if (document.querySelector('main.finding')) return;
  var goal = location.hash && document.getElementById(location.hash.slice(1));
  var nav = performance.getEntriesByType('navigation')[0];
  // 설명을 접어 자리가 바뀌었으므로 물음표가 가리킨 곳으로 다시 맞춘다. 뒤로 와서 보던 자리는 그대로 둔다.
  if (goal && !(nav && nav.type === 'back_forward')) goal.scrollIntoView();
  // 도움말 찾기에서 번호 설명으로 온 때에는 접힌 칸을 펴고 그 설명을 보인다.
  if (goal && goal.classList.contains('n')) { goal.parentNode.open = true; goal.scrollIntoView(); return; }
  var hots = document.querySelectorAll('.hot:not(.c)');
  for (var i = 0; i < hots.length; i++) {
    var b = hots[i].getBoundingClientRect();
    if (b.top >= 0 && b.bottom <= innerHeight) { open(hots[i]); return; }
  }
  // 짧은 화면이라 보이는 네모가 하나도 없으면 그 그림의 1번이 보이게 내린다.
  if (goal && goal.tagName !== 'H2') return;
  var pic = (goal || document.querySelector('h2')).nextElementSibling;
  while (pic && !pic.classList.contains('pic')) pic = pic.nextElementSibling;
  var first = pic && pic.querySelector('.hot');
  if (first) { first.scrollIntoView({ block: 'center' }); open(first); }
}
if (document.readyState === 'complete') showFirst(); else addEventListener('load', showFirst);
})();
