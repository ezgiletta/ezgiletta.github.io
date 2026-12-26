---
permalink: /
title: "About me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I am a doctoral researcher at Siemens AG under the supervision of Prof. Dr. Chunyang Chen at the Technical University of Munich (TUM).

My research explores how AI agents can improve and modernize existing software. I am particularly interested in how these agents can identify performance bottlenecks, optimize code, and support software evolution. I also work on developing benchmarks and testing approaches to evaluate how reliably these agents perform in software engineering tasks.

Feel free to reach out if you are interested in research collaborations, thesis opportunities, or discussing ideas related to AI for software engineering.

## News

{% assign news_items = site.data.news | sort: "date" | reverse %}
{% if news_items.size > 0 %}
<ul class="news-list" tabindex="0" aria-label="News">
  {% for item in news_items %}
  <li>
    <time datetime="{% if item.precision == 'month' %}{{ item.date | date: '%Y-%m' }}{% else %}{{ item.date | date: '%Y-%m-%d' }}{% endif %}">{% if item.precision == 'month' %}{{ item.date | date: "%b %Y" }}{% else %}{{ item.date | date: "%b %-d, %Y" }}{% endif %}</time>
    <span>{% if item.title %}<a class="news-title" href="{{ item.url | relative_url }}">{{ item.title | escape }}</a><span class="news-detail">Accepted at {{ item.venue | escape }}</span>{% else %}{{ item.text | escape }}{% endif %}</span>
  </li>
  {% endfor %}
</ul>
{% else %}
No news to share yet.
{% endif %}
