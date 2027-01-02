/**
 * 小雨田的博客 · 极简交互脚本
 * 阅读进度条 + 文章目录（滚动高亮）+ 复制链接 + 回到顶部
 */
(function () {
  "use strict";

  /* ---------- 阅读进度条 ---------- */
  var progress = document.createElement("div");
  progress.className = "reading-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    progress.style.transform = "scaleX(" + ratio + ")";
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.createElement("button");
  toTop.className = "back-to-top";
  toTop.type = "button";
  toTop.setAttribute("aria-label", "回到顶部");
  toTop.textContent = "↑";
  document.body.appendChild(toTop);
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function updateToTop() {
    var y = window.scrollY || document.documentElement.scrollTop;
    toTop.classList.toggle("show", y > 600);
  }

  /* ---------- 文章目录 ---------- */
  var tocBox = document.querySelector(".post-toc");
  var tocList = document.getElementById("post-toc-list");
  var tocLinks = [];
  if (tocBox && tocList) {
    var content = document.querySelector(".post-content");
    var heads = content ? content.querySelectorAll("h2, h3") : [];
    if (heads.length < 2) {
      tocBox.style.display = "none";
    } else {
      var ul = document.createElement("ul");
      ul.className = "toc-list";
      heads.forEach(function (h, i) {
        if (!h.id) h.id = "toc-h-" + i;
        var li = document.createElement("li");
        li.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        a.addEventListener("click", function (e) {
          e.preventDefault();
          h.scrollIntoView({ behavior: "smooth" });
          history.replaceState(null, "", "#" + h.id);
        });
        li.appendChild(a);
        ul.appendChild(li);
        tocLinks.push({ a: a, h: h });
      });
      tocList.appendChild(ul);
    }
  }

  function updateTocActive() {
    if (!tocLinks.length) return;
    var y = (window.scrollY || document.documentElement.scrollTop) + 120;
    var current = tocLinks[0];
    tocLinks.forEach(function (item) {
      if (item.h.offsetTop <= y) current = item;
    });
    tocLinks.forEach(function (item) {
      item.a.classList.toggle("active", item === current);
    });
  }

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById("copy-link-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var url = window.location.href;
      var done = function () {
        copyBtn.textContent = "已复制 ✓";
        setTimeout(function () { copyBtn.textContent = "复制链接"; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url, done); });
      } else {
        fallbackCopy(url, done);
      }
    });
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* 复制失败，保持原样 */ }
    document.body.removeChild(ta);
  }

  /* ---------- 滚动监听（节流） ---------- */
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateProgress();
          updateToTop();
          updateTocActive();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateProgress();
  updateToTop();
  updateTocActive();
})();
