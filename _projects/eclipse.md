---
layout: project-detail
title: Eclipse RISC-V chip
description: I took a RISC-V SoC with stochastic rounding through verification and tapeout, then measured 370 MHz on silicon.
img: assets/img/projects/eclipse/eclipse01.jpg
report_pdf: eclipse.pdf
importance: 7
category: Hardware design
photo: true
---

I integrated my [stochastic rounding unit]({{ '/projects/stochastic-rounding/' | relative_url }}) into [Eclipse](https://asic.ethz.ch/2022/Eclipse.html), a PULPissimo-based RISC-V SoC. The chip also includes an X-interface and a T-Head division and square-root unit.

At the [Integrated Systems Laboratory](https://iis.ee.ethz.ch/) at ETH Zurich, I verified the RTL and completed the physical design flow for tapeout in TSMC's **65 nm** process. After fabrication, I used an ASIC tester to check functionality, measure power consumption, and verify **370 MHz operation at 1.2 V** at room temperature.

## Architecture and physical design

Eclipse combines a [PULPissimo](https://github.com/pulp-platform/pulpissimo) microcontroller, a CV32E40P RISC-V core and 192 KiB of on-chip SRAM. The core and peripherals use separate clock domains. I used JTAG to load test programs, configure the clock and inspect the results.

{% include figure.html path="assets/img/projects/eclipse/eclipse_arch.jpg" class="img-fluid" alt="Eclipse SoC architecture showing the processor and peripherals." lazy=true caption="Eclipse system architecture." %}
<div class="figure-pair">
  {% include figure.html path="assets/img/projects/eclipse/eclipse_layout2_sml.jpg" class="img-fluid" alt="Physical layout of the Eclipse SoC." lazy=true caption="Final layout in TSMC 65 nm." %}
  {% include figure.html path="assets/img/projects/eclipse/eclipse01.jpg" class="img-fluid" alt="Fabricated Eclipse chip." lazy=true caption="The fabricated 2 mm × 2 mm die." %}
</div>

## Post-silicon testing

I tested the packaged chip on an ASIC tester, sweeping the supply voltage and clock frequency while running integer and floating-point workloads.

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/eclipse/eclipse_ontester.jpg" class="img-fluid" alt="Eclipse in the socket on an ASIC tester." lazy=true caption="Eclipse on the tester." %}
  {% include figure.html path="assets/img/projects/eclipse/Eclipse_Test_Summary.png" class="img-fluid" alt="Measured function, frequency and power results." lazy=true caption="Post-silicon measurements." %}
</div>

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/eclipse/mmfp32_power_freq_plot.png" class="img-fluid" alt="Power versus frequency for FP32 matrix multiplication." lazy=true caption="FP32 matrix multiplication." %}
  {% include figure.html path="assets/img/projects/eclipse/mmint32_power_freq_plot.png" class="img-fluid" alt="Power versus frequency for INT32 matrix multiplication." lazy=true caption="INT32 matrix multiplication." %}
</div>

{% include figure.html path="assets/img/projects/eclipse/max_freq_with_power.png" class="img-fluid" alt="Highest passing clock frequency and power for each supply voltage." lazy=true caption="Maximum clock frequency and power at room temperature." %}
