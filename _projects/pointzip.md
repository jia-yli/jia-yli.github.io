---
layout: project-detail
title: PointZip
description: PointZip compresses climate data while keeping the error at every grid point within the uncertainty of the original data.
publication_link: https://arxiv.org/abs/2611.21312
importance: 10
category: Computing systems
img: assets/img/projects/pointzip.jpg
preview: assets/img/projects/pointzip-wind.png
featured: true
paper_key: li2026pointzip
paper_label: Preprint
venue: arXiv preprint · 2026
highlight: >-
  I designed a compressor that limits the error at each grid point based on local uncertainty. It achieved **69.3× compression** on core ERA5 variables.
---

The uncertainty in climate data varies from one grid point to the next. Enforcing the tightest error bound everywhere wastes storage. A looser global bound can erase detail in regions where observations are more precise.

I designed a two-stage codec that first compresses the field as a whole. Wherever the reconstruction error exceeds the local error bound, PointZip stores a sparse correction. This lets it preserve fine detail where it matters most.

{% include figure.html path=page.img class="img-fluid" alt="PointZip encodes a climate field and corrects residuals that exceed the local error bound." caption="The PointZip compression pipeline." %}

## Results

On core ERA5 variables, PointZip achieved **69.3× compression** in one pass, with **12.6× the encoding throughput** of EBCC. On remapped ICON output, it achieved **108× compression** and reduced overall write bandwidth requirements by **72×**.

{% include figure.html path=page.preview class="img-fluid" lazy=true alt="Wind and divergence fields and their reconstruction errors for PointZip and six other compressors." caption="Hurricane Milton wind fields, derived divergence and reconstruction errors at comparable compression ratios." %}

<p class="credit">Figures 1 and 9 from <a href="{{ page.publication_link }}">Li et al., PointZip</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). The homepage and project gallery show a crop of Figure 9.</p>
