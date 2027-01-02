// 도움말 찾기. 쪽마다 제목 아래에 찾는 칸을 넣고, 도움말 모든 쪽에서 찾아 그 설명으로 바로 간다.
// 목록(index.html)에 있는 쪽을 그때그때 읽어 찾으므로 글을 고쳐도 여기는 고칠 것이 없다.
(function () {
var MAX = 30;
// 도움말과 다르게 부르기 쉬운 말
var SAME = { '버튼': '단추', '볼륨': '음량', '아이콘': '표지판', '네비': '내비', '단속': '카메라', '지우': '삭제', '정류소': '정류장' };
var css = document.createElement('style');
css.textContent = '.find input{width:100%;height:44px;border:1px solid #6189AB;border-radius:8px;padding:0 12px;font:16px system-ui,sans-serif;background:#fff;color:#26323D}'
  + 'main.finding>*{display:none}main.finding>.box:first-child,main.finding>.find,main.finding>.hits{display:block}'
  + '.hits .row b{color:#1B3A93}.hits mark{background:#FFF0A6;color:inherit}';
document.head.appendChild(css);

var rows = null, loading = null;
function flat(s) { return s.toLowerCase().replace(/\s+/g, ''); }

// 한 쪽에서 번호 설명과 자세한 설명을 모두 꺼낸다.
function rowsOf(page, text) {
  var main = new DOMParser().parseFromString(text, 'text/html').querySelector('main');
  var name = main.querySelector('h1').textContent, part = '', pic = '', list = [];
  [].forEach.call(main.children, function (e) {
    if (e.tagName === 'H2') part = e.textContent;
    if (e.classList.contains('pic')) pic = e.querySelector('img').getAttribute('src').replace(/^.*\/|\.webp.*$/g, '');
    var n = e.classList.contains('n');
    if (!n && !e.classList.contains('d')) return;
    var title = e.querySelector('b').textContent, body = n ? e.querySelector('div') : e, lines = [], first = '';
    body.childNodes.forEach(function (c) {
      if (c.nodeName === 'P') lines.push(c.textContent);
      else if (c.nodeName !== 'B') first += c.textContent;
    });
    if (first.trim()) lines.unshift(first.trim());
    list.push({ link: page + '#' + (n ? 'n' + pic + '-' + e.querySelector('i').textContent : e.id),
      where: name === part || !part ? name : name + ' > ' + part, title: title, lines: lines,
      a: flat(title), b: flat(name + part), c: flat(lines.join(' ')) });
  });
  return list;
}

function read(url) {
  return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.text(); });
}
function load() {
  if (!loading) {
    loading = (window.HELP_PAGES ? Promise.resolve(window.HELP_PAGES) : read('index.html').then(function (text) {
      var links = [].map.call(new DOMParser().parseFromString(text, 'text/html').querySelectorAll('a.row'), function (a) { return a.getAttribute('href'); });
      return Promise.all(links.map(function (link) { return read(link).then(function (t) { return [link, t]; }); }));
    })).then(function (pages) {
      rows = [].concat.apply([], pages.map(function (p) { return rowsOf(p[0], p[1]); }));
    });
    loading.catch(function () { loading = null; });
  }
  return loading;
}

// 낱말이 모두 든 것만 고르고, 제목에 있는 것을 먼저 보인다.
function search(words) {
  return rows.map(function (r, i) {
    var score = 0;
    for (var k = 0; k < words.length; k++) {
      var s = 0;
      words[k].forEach(function (w) { s = Math.max(s, r.a.indexOf(w) >= 0 ? 9 : r.c.indexOf(w) >= 0 ? 3 : r.b.indexOf(w) >= 0 ? 2 : 0); });
      if (!s) return null;
      score += s;
    }
    return { r: r, s: score, i: i };
  }).filter(Boolean).sort(function (x, y) { return y.s - x.s || x.i - y.i; });
}

// 찾은 낱말이 든 첫 문단을 보이고, 그 낱말에 노란 칠을 한다.
function paint(to, lines, words) {
  var all = [].concat.apply([], words), line = lines.filter(function (l) { return all.some(function (w) { return flat(l).indexOf(w) >= 0; }); })[0] || lines[0] || '';
  var low = line.toLowerCase(), at = 0;
  while (at < line.length) {
    var best = -1, len = 0;
    all.forEach(function (w) { var p = low.indexOf(w, at); if (p >= 0 && (best < 0 || p < best)) { best = p; len = w.length; } });
    if (best < 0) break;
    to.appendChild(document.createTextNode(line.slice(at, best)));
    to.appendChild(document.createElement('mark')).textContent = line.slice(best, best + len);
    at = best + len;
  }
  to.appendChild(document.createTextNode(line.slice(at)));
}

document.querySelectorAll('main').forEach(function (main) {
  var find = document.createElement('div'), hits = document.createElement('div');
  find.className = 'box find';
  find.innerHTML = '<input type="search" placeholder="도움말에서 찾기" aria-label="도움말에서 찾기" autocomplete="off" enterkeyhint="search">';
  hits.className = 'hits';
  hits.setAttribute('aria-live', 'polite');
  main.firstElementChild.after(find, hits);
  var input = find.firstChild;
  function say(text) { var d = document.createElement('div'); d.className = 'box'; d.textContent = text; hits.appendChild(d); }
  function show() {
    var words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    main.classList.toggle('finding', words.length > 0);
    hits.textContent = '';
    if (!words.length) return;
    if (!rows) {
      say('찾고 있습니다.');
      load().then(show, function () { hits.textContent = ''; say('도움말을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 입력해 주십시오.'); });
      return;
    }
    words = words.map(function (w) {
      var list = [w];
      Object.keys(SAME).forEach(function (k) { if (w.indexOf(k) >= 0) list.push(w.replace(k, SAME[k])); });
      return list;
    });
    var found = search(words);
    say(!found.length ? '찾는 내용이 없습니다. 더 짧은 낱말로 찾아 주십시오.'
      : found.length > MAX ? found.length + '개를 찾아 ' + MAX + '개를 보입니다. 낱말을 더 입력하면 줄어듭니다.' : found.length + '개를 찾았습니다.');
    found.slice(0, MAX).forEach(function (f) {
      var a = document.createElement('a'), way = document.createElement('span'), b = document.createElement('b'), p = document.createElement('div');
      a.className = 'box row';
      a.href = f.r.link;
      way.className = 'way';
      way.textContent = f.r.where;
      b.textContent = f.r.title;
      paint(p, f.r.lines, words);
      a.append(way, b, p);
      hits.appendChild(a);
    });
  }
  input.addEventListener('input', show);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') input.blur(); });
  // 지금 쪽에 있는 설명이면 쪽을 다시 열지 않고 그 자리로 간다.
  hits.addEventListener('click', function (e) {
    var a = e.target.closest('a.row'), goal = a && a.pathname === location.pathname && document.getElementById(a.hash.slice(1));
    if (!goal) {
      // 보고 뒤로 왔을 때 찾던 결과가 다시 보이게 적어 둔다.
      if (a) history.replaceState({ find: input.value }, '');
      return;
    }
    e.preventDefault();
    input.value = '';
    show();
    history.replaceState(null, '', a.hash);
    var more = goal.closest('details');
    if (more) more.open = true;
    goal.scrollIntoView();
  });
  if (history.state && history.state.find) { input.value = history.state.find; show(); }
});
})();
