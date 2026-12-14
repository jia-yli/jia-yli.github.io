---
layout: page
title: Projects
permalink: /projects/
nav: true
nav_order: 2
display_categories:
  - Computing systems
  - Hardware design
  - Vision, graphics and photonics
---

<div class="portfolio">
  {% for category in page.display_categories %}
    {% assign group = site.projects | where: "category", category | sort: "importance" | reverse %}
    {% if group.size > 0 %}
      <section class="project-category">
        <h2>{{ category }}</h2>
        <div class="project-grid">
          {% for project in group %}
            {% include projects.html %}
          {% endfor %}
        </div>
      </section>
    {% endif %}
  {% endfor %}
</div>
