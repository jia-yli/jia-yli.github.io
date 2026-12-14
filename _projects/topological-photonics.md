---
layout: project-detail
title: Topological photonics
description: I studied how a photonic crystal laser can confine light in one radiation channel and emit it through another.
img: assets/img/projects/topological-photonics/BIC-thumbnail.jpg
publication_link: https://www.nature.com/articles/s41467-022-34307-4
importance: 1
category: Vision, graphics and photonics
paper_key: sang2022lasing
---

I used electromagnetic simulations and mathematical analysis to study a polarization vortex outside the first Brillouin zone at Peking University. This work contributed to a single-mode laser reported in [Nature Communications](https://doi.org/10.1038/s41467-022-34307-4).

## Confining light while allowing it to escape

A photonic crystal can trap light in a mode known as a bound state in the continuum (BIC). In an ideal structure, the mode radiates no power into free space. This helps confine light inside the laser but leaves a practical question. How do we extract the light?

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/topological-photonics/PhotonicCrystal.jpg" class="img-fluid" alt="Photonic crystal lattice and its band structure." lazy=true caption="A photonic crystal and its light cone." %}
  {% include figure.html path="assets/img/projects/topological-photonics/TopologicalCharge.jpg" class="img-fluid" alt="Simulated polarization field and quality factor near a bound state." lazy=true caption="Polarization vortex at a bound state in the continuum." %}
</div>

Our design opens two radiation channels for the same mode. One channel carries a polarization vortex with a topological charge of −1. Radiation vanishes at the vortex in this channel, while the other channel emits linearly polarized light.

{% include figure.html path="assets/img/projects/topological-photonics/OurSystem.jpg" class="img-fluid" alt="Two radiation channels in a photonic crystal with a large light cone." lazy=true caption="The polarization vortex lies outside the first Brillouin zone." %}

## Identifying the vortex

I located a mode near 1,400 nm and extracted its far-field polarization. As the wave vector makes one loop around the vortex, the polarization direction makes one turn in the opposite direction.

{% include figure.html path="assets/img/projects/topological-photonics/SimulationResult.jpg" class="img-fluid" alt="Simulated polarization vortex with topological charge −1." lazy=true caption="Model geometry and simulated far-field polarization." %}
{% include figure.html path="assets/img/projects/topological-photonics/ModeProfile.jpg" class="img-fluid" alt="Electromagnetic mode profile inside and outside the crystal." lazy=true caption="The corresponding mode in real space." %}

## Separating the radiation channels

Close to the vortex, numerical noise makes it difficult to measure the weak radiation from the confined mode directly. I used coupled-mode theory to extract the quality factor of each channel from simulated transmission spectra.

{% include figure.html path="assets/img/projects/topological-photonics/CMTTheory.jpg" class="img-fluid" alt="Relationship between transmission and the quality factors of the two channels." lazy=true caption="Coupled-mode model for extracting channel losses." %}
{% include figure.html path="assets/img/projects/topological-photonics/ChannelQExtract.jpg" class="img-fluid" alt="Fitted channel quality factors from transmission spectra." lazy=true caption="Transmission spectra and channel-specific quality factors." %}

We also derived an equation for the vortex position from the propagation and scattering of waves in the crystal. Its predictions agreed with simulations across different device geometries.

<div class="figure-pair">
  {% include figure.html path="assets/img/projects/topological-photonics/CWTTheory.jpg" class="img-fluid" alt="Derivation of the predicted vortex position." lazy=true caption="Predicting the vortex position." %}
  {% include figure.html path="assets/img/projects/topological-photonics/CWTTheoryandSim.jpg" class="img-fluid" alt="Comparison between predicted vortex locations and simulations." lazy=true caption="Predictions and simulation results." %}
</div>
