---
title: 经典小说
layout: page
permalink: /classic-novels/
---

<div class="classic-novels">
  <p class="classic-intro">电子小说与名著，点封面跳转到对应的公开页面。</p>
  {% for group in site.data.favorites.books %}
    {% if group.category == "电子小说" or group.category == "名著" %}
      <h2 class="fav-group classic-group">{{ group.category }}</h2>
      <div class="fav-grid classic-grid fav-books">
        {% for item in group.items %}
          <div class="fav-item">
            {% if item.url %}
              <a href="{{ item.url }}" target="_blank" rel="noopener" title="{{ item.name }}"><img src="{{ item.img | relative_url }}" alt="{{ item.name }}" loading="lazy"></a>
            {% else %}
              <img src="{{ item.img | relative_url }}" alt="{{ item.name }}" loading="lazy">
            {% endif %}
            <span>{{ item.name }}</span>
          </div>
        {% endfor %}
      </div>
    {% endif %}
  {% endfor %}
</div>
