---
layout: project-detail
title: DedupCore
description: I moved page deduplication onto an FPGA to eliminate round trips to the host. This single-node design led to StreamDedup.
img: assets/img/projects/dedupcore/FPGAOverviewShort.jpg
report_pdf: dedupcore.pdf
github_url: https://github.com/jia-yli/dedup
importance: 5
category: Hardware design
---

I built an FPGA accelerator for page deduplication in the [Systems Group](https://systems.ethz.ch/) at ETH Zurich. Keeping the hash table on the FPGA eliminated host round trips for metadata lookups. The single-node design reached **12.7 GB/s** with write latency **under 30 µs**. I later extended this work to distributed storage in [StreamDedup]({{ '/projects/streamdedup/' | relative_url }}).

## Moving the index onto the FPGA

The system sits between the host and the SSD. It fingerprints each incoming page, looks up the fingerprint and sends only unique pages to storage. The FPGA also maintains the mapping from logical pages to stored copies.

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/dedupcore/AlgoOverview.jpg" class="img-fluid" alt="Duplicate pages map to a single copy in storage." lazy=true caption="Page deduplication." %}
  {% include figure.html path="assets/img/projects/dedupcore/SysSetup.jpg" class="img-fluid" alt="FPGA between the CPU and the SSD." lazy=true caption="System setup." %}
</div>

I built the accelerator on [Coyote](https://github.com/fpgasystems/Coyote). Multiple state machines process hash table requests in parallel, while a lock table coordinates concurrent updates to the same bucket.

{% include figure.html path="assets/img/projects/dedupcore/FPGAOverviewFull.jpg" class="img-fluid" alt="Parallel hash table engines, lock table and page processing logic." lazy=true caption="DedupCore architecture." %}

## Handling deletions in the Bloom filter

Every hash table bucket has a Bloom filter to identify new pages quickly. A conventional Bloom filter cannot remove entries safely. I used the work already done on a false positive to rebuild the filter. Because the lookup visits the entire bucket, it can reconstruct the filter without an extra read or a counter for every bit.

{% include figure.html path="assets/img/projects/dedupcore/Bf_Reconstruct.jpg" class="img-fluid" alt="Hash table traversal rebuilds a Bloom filter after a false positive." lazy=true caption="Rebuilding a bucket’s Bloom filter during lookup." %}

## Throughput and latency

With six parallel lookup engines, the design saturated the DMA interface on repeated pages. Even when the hash table was nearly full and every incoming page was new, throughput reached **12.1 GB/s**.

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/dedupcore/throughput_fullness_6FSM_BF_big.png" class="img-fluid" alt="Throughput across hash table occupancies." lazy=true caption="Throughput versus table occupancy." %}
  {% include figure.html path="assets/img/projects/dedupcore/latency_fullness_6FSM_BF_big.png" class="img-fluid" alt="Latency across hash table occupancies." lazy=true caption="Latency versus table occupancy." %}
</div>
{% include figure.html path="assets/img/projects/dedupcore/ThroughputVsDedupRatio.png" class="img-fluid" alt="Throughput for input streams with different proportions of duplicate pages." lazy=true caption="Throughput versus the fraction of duplicate pages." %}
{% include figure.html path="assets/img/projects/dedupcore/FPGAFloorplan.jpg" class="img-fluid" alt="FPGA floorplan of the complete design." lazy=true caption="The design occupied roughly two thirds of the FPGA." %}
