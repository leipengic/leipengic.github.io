---
title: 联系
layout: page
permalink: /contact/
---

## 媒体矩阵

无论是建筑信息化的实践探讨，还是技术问题的请教交流，都欢迎随时通过以下方式找到我。

<div class="contact-grid">
  <a class="contact-card" id="contact-mail">
    <div class="contact-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7.5 8.5 5.8 8.5-5.8"/></svg>
    </div>
    <div class="contact-body">
      <h3>邮箱</h3>
      <p id="contact-mail-addr">邮箱地址加载中…</p>
    </div>
  </a>

  {% for link in site.social.links %}
    {% if link.img %}
      <div class="contact-card contact-card-qr">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 4C4.9 4 2 6.5 2 9.6c0 1.8 1 3.3 2.6 4.3l-.6 1.9 2.4-1.2c.7.2 1.4.3 2.1.3h.6a5 5 0 0 1-.2-1.4c0-3 2.9-5.3 6.4-5.3h.6C15.5 5.9 12.4 4 8.5 4Zm-2.3 4.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Zm4.6 0a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"/><path d="M22 14.3c0-2.6-2.5-4.6-5.6-4.6s-5.6 2-5.6 4.6 2.5 4.6 5.6 4.6c.6 0 1.2-.1 1.8-.3l2 1-.6-1.7c1.4-.9 2.4-2.3 2.4-3.6Zm-7.4-.8a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm3.6 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"/></svg>
        </div>
        <div class="contact-body">
          <h3>{{ link.label }}</h3>
          <img class="contact-qr" src="{{ link.img | relative_url }}" alt="{{ link.label }}二维码">
        </div>
      </div>
    {% else %}
      <a class="contact-card" href="{{ link.url }}" target="_blank" rel="noopener">
        <div class="contact-icon">
          {% if link.label == 'GitHub' %}
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12 11.44 11.44 0 0 0 3.01 17.36c.58.1.79-.25.79-.55v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.77 2.73 1.26 3.4.96.11-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.5 11.5 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.2c0 .3.21.68.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>
          {% elsif link.label == 'B站' %}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="13" rx="3"/><path d="M7 3.5h10l2.5 2.5v2.5H4.5V6L7 3.5Z"/><path d="m9.2 11 2.1 2.1L15 9.2"/></svg>
          {% elsif link.label == '知乎' %}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.4 8.6a3 3 0 0 1 5.2 2c0 2.4-5 3.4-5 5.4"/><path d="M12 17h.01"/></svg>
          {% elsif link.label == '微博' %}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12c2.6-3.6 6.2-5.2 9.8-4.7 4.1.5 6.7 3.1 6.2 5.6-.4 2.5-3.6 3.9-6.6 3.3-2-.4-3.5-1.6-4-3.2"/><circle cx="10" cy="12" r="1.6"/></svg>
          {% endif %}
        </div>
        <div class="contact-body">
          <h3>{{ link.label }}</h3>
          <p>{{ link.url }}</p>
        </div>
      </a>
    {% endif %}
  {% endfor %}
</div>

> 扫码或点击卡片均可联系，添加微信请备注来意。欢迎同行交流建筑信息化与数字赋能实践。

<script>
  (function () {
    // 邮箱地址以字符串拼接方式写入，规避 Cloudflare 邮件地址混淆
    var addr = 'leip9' + '@' + 'outlook' + '.com';
    var card = document.getElementById('contact-mail');
    if (card) {
      card.setAttribute('href', 'mailto:' + addr);
    }
    var p = document.getElementById('contact-mail-addr');
    if (p) {
      p.textContent = addr;
    }
  })();
</script>
