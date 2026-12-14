---
layout: project-detail
title: Real-time vision with event cameras
description: I designed a sensor board and wrote CUDA kernels for a dual-camera detection system with under 30 ms latency.
img: assets/img/projects/event-vision/detection.jpg
publication_link: https://doi.org/10.1117/12.3069885
importance: 7
category: Vision, graphics and photonics
paper_key: moosmann2025event
photo: true
---

I designed the sensor interface board and wrote CUDA kernels to stitch two camera streams into a single wide field of view. The system detects and tracks objects with **under 30 ms** of end-to-end latency.

## Live detection on NVIDIA Jetson AGX Orin

These clips show the detection stage before tracking.

<div class="row mt-3">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include video.html path="assets/video/event-vision-1.mp4" class="img-fluid rounded" title="Object detection in the first stitched event stream" %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include video.html path="assets/video/event-vision-2.mp4" class="img-fluid rounded" title="Object detection in the second stitched event stream" %}
    </div>
</div>
<div class="caption">
    Detection confidence threshold 0.5 · IoU threshold 0.4
</div>
