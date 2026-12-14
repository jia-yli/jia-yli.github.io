---
layout: project-detail
title: Smart Data Mover for Ascend
description: I co-designed hardware and software to accelerate convolution and matrix multiplication on Huawei Ascend.
img: assets/img/projects/ascend-data-mover/AscendCard.png
importance: 4
category: Computing systems
---

At Huawei Zurich Research Center, I worked on the Smart Data Mover for Ascend. I designed hardware extensions to exploit sparsity and developed CUDA kernels for GPUs and TIK operators for Ascend.

{% include figure.html path="assets/img/projects/ascend-data-mover/DaVinciArchitecture.png" alt="Data flow in the Da Vinci architecture of Huawei Ascend" class="img-fluid rounded" %}
<div class="caption">
    Huawei Ascend’s Da Vinci architecture. Image from <a href='https://link.springer.com/chapter/10.1007/978-981-19-2879-6_6'>Huawei Atlas AI Computing Solution, Springer</a>.
</div>

On Ascend, the hardware and software changes accelerated EfficientDet convolutions on MOT17 by up to **7×**. They also sped up matrix multiplication in a recommendation model by up to **10%** without loss of precision.
