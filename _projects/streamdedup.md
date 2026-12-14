---
layout: project-detail
title: StreamDedup
description: An FPGA pipeline detects duplicate writes across storage nodes and compresses unique data before it reaches storage.
publication_link: https://doi.org/10.1145/3799896
github_url: https://github.com/jia-yli/distributed-dedup
importance: 9
category: Computing systems
img: assets/img/projects/streamdedup.png
featured: true
paper_key: li2026streamdedup
venue: ACM TRETS · 2026
highlight: >-
  I built an FPGA pipeline that uses RDMA to find duplicate writes across storage nodes. It reached **nearly 1 Tb/s** of aggregate write throughput on ten nodes.
---

Two clients can write identical data to different storage nodes. Detecting that duplicate requires a lookup outside the local node, and the lookup sits directly on the write path.

I built an FPGA pipeline for inline deduplication and compression. It uses RDMA to query a distributed index, so a node can find a duplicate even when another node holds the matching entry.

{% include figure.html path=page.img class="img-fluid" alt="StreamDedup at the storage front end deduplicates data between compute and storage servers." caption="Network-attached deduplication in disaggregated storage." %}

On a single node, the deduplication pipeline took **under 25 µs per write**, a **64× speedup** over the CPU baseline. Across ten nodes, aggregate write throughput reached **nearly 1 Tb/s**, close to the network's line rate.

I developed the original single-node design in [DedupCore]({{ '/projects/dedupcore/' | relative_url }}).

<p class="credit">Figure 1 from <a href="{{ page.publication_link }}">Li et al., StreamDedup</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p>
