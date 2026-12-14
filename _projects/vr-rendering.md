---
layout: project-detail
title: Real-time rendering in VR
description: We converted neural scene representations into textured meshes that render at 72 frames per second on a Quest 2.
img: assets/img/projects/vr-rendering/thumbnail.jpg
github_url: https://github.com/jia-yli/vr-neural-dynamic-rendering
importance: 6
category: Vision, graphics and photonics
photo: true
---

We rendered a reconstructed scene at **72 frames per second** on an Oculus Quest 2. The headset rendered the scene locally, including moving objects. We demonstrated the system in the [Mixed Reality](https://cvg.ethz.ch/lectures/Mixed-Reality/) course at ETH Zurich.

{% include figure.html path="assets/img/projects/vr-rendering/overview.jpg" class="img-fluid" alt="Neural reconstruction and rendering on a standalone headset." lazy=true caption="From scene reconstruction to a standalone VR headset." %}

## Preparing the scene for mobile hardware

We reconstructed the background and each object separately. Static objects needed a single mesh. For moving objects, we extracted a sequence of meshes, simplified the geometry and baked the original colors into textures.

{% include figure.html path="assets/img/projects/vr-rendering/method_bigref.jpg" class="img-fluid" alt="Extracting and simplifying meshes before texture baking." lazy=true caption="The mesh extraction and texture baking pipeline." %}

Baking textures preserved fine detail as we reduced the vertex count. This let us fit more of the scene into each frame’s rendering budget.

{% include figure.html path="assets/img/projects/vr-rendering/results.jpg" class="img-fluid" alt="Visual comparison of simplified meshes and frame rates for different levels of scene complexity." lazy=true caption="Visual quality and frame rate at different levels of mesh complexity." %}
