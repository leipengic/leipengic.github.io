/**
 * 小雨田的博客 · 极简交互脚本
 * 仅一个功能：阅读进度条（沉浸阅读时的位置感知）
 */
(function () {
  "use strict";

  // 仅在文章/页面有实质内容时启用，避免空页上的无效监听
  var progress = document.createElement("div");
  progress.className = "reading-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    progress.style.transform = "scaleX(" + ratio + ")";
  }

  // 节流：滚动事件用 requestAnimationFrame 合并
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateProgress();
})();
