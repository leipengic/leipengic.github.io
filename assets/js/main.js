/**
 * 小雨田的博客 · 极简交互脚本
 * 功能一：阅读进度条（沉浸阅读时的位置感知）
 * 功能二：右侧目录——从文章/页面正文的 h2、h3 生成，滚动时高亮当前节
 */
(function () {
  "use strict";

  /* ---------- 功能一：阅读进度条 ---------- */
  var progress = document.createElement("div");
  progress.className = "reading-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    progress.style.transform = "scaleX(" + ratio + ")";
  }

  /* ---------- 功能二：右侧目录 ---------- */
  var tocCard = document.getElementById("toc-card");
  var tocNav = document.getElementById("toc");
  var tocLinks = [];
  var tocTargets = [];

  function buildToc() {
    if (!tocCard || !tocNav) return;
    // 只在文章页（.post-content）或内容页（.page-content）生成目录
    var content =
      document.querySelector(".post-content") ||
      document.querySelector(".page-content");
    if (!content) return;

    var headings = content.querySelectorAll("h2, h3");
    if (headings.length === 0) return; // 无标题：目录卡片保持隐藏

    var ul = document.createElement("ul");
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      var text = (h.textContent || "").trim();
      if (!text) continue;
      // 标题没有 id 时补一个，保证锚点可跳
      if (!h.id) h.id = "toc-" + (i + 1);

      var li = document.createElement("li");
      if (h.tagName === "H3") li.className = "toc-h3";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = text;
      li.appendChild(a);
      ul.appendChild(li);
      tocLinks.push(a);
      tocTargets.push(h);
    }
    if (tocLinks.length === 0) return;
    tocNav.appendChild(ul);
    tocCard.hidden = false;
    updateTocActive();
  }

  // 滚动高亮：取视口上方 100px 内最后一个标题为当前节
  function updateTocActive() {
    if (tocLinks.length === 0) return;
    var offset = 100;
    var current = 0;
    for (var i = 0; i < tocTargets.length; i++) {
      if (tocTargets[i].getBoundingClientRect().top <= offset) current = i;
      else break;
    }
    for (var j = 0; j < tocLinks.length; j++) {
      if (j === current) tocLinks[j].classList.add("active");
      else tocLinks[j].classList.remove("active");
    }
  }

  buildToc();

  /* ---------- 滚动监听：进度条与目录高亮共用一次 rAF 节流 ---------- */
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateProgress();
          updateTocActive();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateProgress();
})();
