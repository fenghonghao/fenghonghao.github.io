---
layout: about
title: about
permalink: /
subtitle: Undergraduate, School of Computer Science and Engineering, <a href='https://www.scut.edu.cn/en/'>South China University of Technology</a>

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>Guangzhou, China</p>

selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

I am an undergraduate student at the School of Computer Science and Engineering, [South China University of Technology (SCUT)](https://www.scut.edu.cn/en/).

My interests lie in AI safety, continual learning and inference acceleration. I also enjoy competitive programming and building tools that make everyday workflows faster.

The best way to reach me is via email: [{{ site.data.socials.email }}](mailto:{{ site.data.socials.email }}). You can also find my projects on [GitHub](https://github.com/fenghonghao).

<h2 id="publications" class="profile-heading">Selected Publications</h2>
{% include_relative _papers.liquid %}

<h2 id="awards" class="profile-heading">Honors &amp; Awards</h2>
{% include_relative _awards.liquid %}

<script defer src="{{ '/assets/js/profile-nav.js' | relative_url }}"></script>
