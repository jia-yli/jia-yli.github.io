---
layout: project-detail
title: RISC-V stochastic rounding
description: I designed a stochastic rounding unit for transprecision floating-point arithmetic and integrated it into OpenHW's CVFPU.
img: assets/img/projects/stochastic-rounding/SR-HWArch.jpg
report_pdf: stochastic-rounding.pdf
github_url: https://github.com/openhwgroup/cvfpu/blob/feature/expanding_dotp/src/fpnew_rounding.sv
importance: 8
category: Hardware design
---

I designed a **transprecision stochastic rounding unit** at ETH Zurich’s [Integrated Systems Laboratory](https://iis.ee.ethz.ch/). It supports the floating-point formats selected when the FPU is instantiated and preserves all five standard RISC-V rounding modes.

I integrated the unit into the expanding dot-product datapath of OpenHW’s [CVFPU](https://github.com/openhwgroup/cvfpu/blob/feature/expanding_dotp/src/fpnew_rounding.sv). I also integrated it into the [Eclipse RISC-V SoC]({{ '/projects/eclipse/' | relative_url }}) and tested the fabricated chip.

## How stochastic rounding works

When repeatedly adding small values to a low-precision accumulator, rounding to the nearest representable number can discard every update. Stochastic rounding chooses the two nearest representable values with probabilities set by the exact result’s distance from each neighbor. In expectation, the rounded result preserves the exact value.

{% include figure.html path="assets/img/projects/stochastic-rounding/RNEandSR.jpg" class="img-fluid" alt="Nearest-even and stochastic rounding applied to the same value." lazy=true caption="Round-to-nearest-even and stochastic rounding." %}

The hardware compares the discarded bits of the result with a pseudorandom number. The comparison selects the rounded output and shares the existing rounding datapath.

{% include figure.html path="assets/img/projects/stochastic-rounding/SRimpl.jpg" class="img-fluid" alt="A pseudorandom comparison selects between adjacent representable values." lazy=true caption="Implementing stochastic rounding with a comparison." %}
{% include figure.html path="assets/img/projects/stochastic-rounding/SR-HWArch.jpg" class="img-fluid" alt="Rounding unit with the new datapath highlighted in yellow." lazy=true caption="The stochastic rounding datapath is highlighted in yellow." %}

## Verification and synthesis

I compared simulated low-precision results with an FP64 software reference across input distributions, instructions and floating-point formats. The experiments varied the comparison width and the configuration of the linear feedback shift register (LFSR).

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/stochastic-rounding/TB.jpg" class="img-fluid" alt="Dot-product testbench with a software reference." lazy=true caption="Dot-product testbench." %}
  {% include figure.html path="assets/img/projects/stochastic-rounding/CasesTested.jpg" class="img-fluid" alt="Floating-point operations and input distributions used in verification." lazy=true caption="Test cases." %}
</div>

The comparison width affected accumulated error over 10,000 operations. Changing the LFSR configuration had little effect in the same tests.

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/stochastic-rounding/Parameter.jpg" class="img-fluid" alt="Accumulated error for different comparison widths." lazy=true caption="Comparison width." %}
  {% include figure.html path="assets/img/projects/stochastic-rounding/LFSR.jpg" class="img-fluid" alt="Error for different generator lengths and output mixing stages." lazy=true caption="LFSR configuration." %}
</div>

In TSMC 65 nm synthesis, the extension added **7% area** to the dot-product unit near the timing optimum, with no timing penalty at that point.

{% include figure.html path="assets/img/projects/stochastic-rounding/AT.jpg" class="img-fluid" alt="Area versus timing with and without stochastic rounding." lazy=true caption="Area and timing at the worst-case process corner." %}
