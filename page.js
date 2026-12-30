// 只管画面: 点「看下一期日期」会跳到日期区, 收起来的段落会自动打开。设计版不会送出任何资料。
document.addEventListener("click", function (e) {
  var a = e.target.closest("a"), b = e.target.closest("button");
  if (a && a.getAttribute("href") === "#") { e.preventDefault(); return; }
  if (a && a.getAttribute("href").charAt(0) === "#") {
    var t = document.getElementById(a.getAttribute("href").slice(1)), d = t && t.closest("details");
    if (d) d.open = true;
  }
  if (b && /menu/i.test((b.id || "") + (b.getAttribute("aria-controls") || ""))) {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  }
});
document.addEventListener("submit", function (e) { e.preventDefault(); });

// 底部价钱栏: 滑过价钱那段才出现, 跟正式页一样
(function () {
  var bar = document.getElementById("stickyCta"), price = document.getElementById("contact");
  if (!bar || !price) return;
  function update() { bar.classList.toggle("translate-y-full", price.getBoundingClientRect().top > 0); }
  addEventListener("scroll", update, { passive: true });
  update();
})();
