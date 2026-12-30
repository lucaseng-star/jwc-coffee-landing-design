/* 中文换行: 词和短句不拆开 (用看不见的连接符 U+2060), 屏幕宽度变了就重排 */
(function () {
  if (!window.Intl || !Intl.Segmenter) return;
  if (!/^zh/i.test(document.documentElement.lang)) {  // 英文: 标题最后一行不要只剩一个字
    document.querySelectorAll('h1,h2,h3').forEach(function (h) {
      var last = h.lastChild;
      if (last && last.nodeType === 3) last.nodeValue = last.nodeValue.replace(/(\S+) (\S+)(\s*)$/, function (m, a, b, c) { return (a + b).length > 14 ? m : a + '\u00a0' + b + c; });
    });
    return;
  }
  var WJ = '⁠', seg = new Intl.Segmenter('zh', { granularity: 'word' });
  var canvas = document.createElement('canvas').getContext('2d');
  // 分词器会拆开的词
  var WORDS = ['咖啡机', '磨豆机', '咖啡馆', '咖啡师', '咖啡角落', '唯一一个', '跟不上', '没碰过', '做不出', '为止', '能晒', '拉不出来', '没基础'];
  function hard(s) { return glue(s.replace(/ /g, '\u00a0')); }  // 空格也要黏, 不然浏览器照样换行
  function glue(s) { return Array.from(s).join(WJ); }
  function join(text) {
    var out = '';
    for (var s of seg.segment(text)) {
      var w = s.segment;
      out += (w.length <= 4 && /^[一-鿿]+$/.test(w)) ? glue(w) : w;
    }
    WORDS.forEach(function (w) {
      out = out.replace(new RegExp(w.split('').join(WJ + '?'), 'g'), glue(w));
    });
    return out.replace(/(\d%?)( *)(?=[个堂杯期天周年月日款张条])/g, function (m, d, sp) { return d + (sp ? '\u00a0' : WJ); });  // 数字和量词不分开
  }
  // 标点之间的短句: 标题里只要一行放得下就整句换行; 内文只黏 8 个字以内的
  function phrases(text, el) {
    var style = getComputedStyle(el), box = el.closest('h1,h2,h3,h4,p,li,div');
    var heading = !!el.closest('h1,h2,h3'), max = box ? box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) : 0;
    canvas.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
    var spacing = parseFloat(style.letterSpacing) || 0;
    return text.replace(/[^，。！？；：·｜]+[，。！？；：·｜]*[」』”）]*/g, function (p) {
      var plain = p.split(WJ).join('').trim();
      var fits = canvas.measureText(plain).width + spacing * plain.length < max * 0.94;
      if (fits && (heading || plain.length <= 8)) return p.replace(plain.length ? /\S[\s\S]*\S|\S/ : /$^/, function (m) { return hard(m.split(WJ).join('')); });
      return p;
    });
  }
  // 段落最后一行至少 4 个字: 把结尾黏成一块
  function tail(text) {
    var plain = text.split(WJ).join(''), end = plain.replace(/\s+$/, '').length, count = 0, i = end;
    while (i > 0 && count < 4) if (/[\u4e00-\u9fffA-Za-z0-9]/.test(plain[--i])) count++;
    var hit = Array.from(seg.segment(plain)).find(function (x) { return x.index <= i && x.index + x.segment.length > i; });
    if (hit) i = hit.index;
    while (i > 0 && /[0-9A-Za-z「『“（,.]/.test(plain[i - 1])) i--;
    while (plain[i] === ' ' || plain[i] === '\u00a0') i++;
    if (end - i > 12) return text;  // 太长就不黏, 免得撑破版面
    var cut = 0, seen = 0;
    while (cut < text.length && seen < i) if (text[cut++] !== WJ) seen++;
    return text.slice(0, cut) + (text[cut] === WJ ? WJ : '') + hard(text.slice(cut).split(WJ).join(''));
  }
  function isLast(node) {
    var box = node.parentElement.closest('h1,h2,h3,h4,p,li,summary');
    if (!box) return false;
    var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), n, last;
    while ((n = w.nextNode())) if (/[\u4e00-\u9fffA-Za-z0-9]/.test(n.nodeValue)) last = n;
    return last === node;
  }
  function run() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) if (/[一-鿿]/.test(n.nodeValue) && !n.parentElement.closest('script,style,option,textarea,#jwh')) nodes.push(n);
    nodes.forEach(function (node) {
      var next = phrases(join(node.nodeValue.split(WJ).join('').replace(/\u00a0/g, ' ')), node.parentElement);
      if (isLast(node)) next = tail(next);
      if (next !== node.nodeValue) node.nodeValue = next;
    });
  }
  window.jwcWrap = run;
  run();
  var timer;
  function later() { clearTimeout(timer); timer = setTimeout(run, 120); }
  addEventListener('resize', later);
  addEventListener('load', later);
  if (document.fonts) document.fonts.ready.then(later);
  document.addEventListener('toggle', later, true);
})();
