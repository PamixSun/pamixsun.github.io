---
title: "Glaucoma Screening Demo"
description: "Interactive Hugging Face Space demo for automated glaucoma screening from retinal fundus images."
pubDate: 2024-05-06
tags: ["Medical Imaging", "Hugging Face", "Glaucoma", "Demo"]
draft: false
---

### Interactive AI Demo

This model is trained specifically on retinal fundus photography to classify images as **glaucoma** or **non-glaucoma**. For accurate predictions, please upload only retinal fundus images—arbitrary or out-of-domain images will not produce meaningful results.

Related open-weight models on Hugging Face:
- [SegFormer for Optic Disc & Cup Segmentation](https://huggingface.co/pamixsun/segformer_for_optic_disc_cup_segmentation)
- [SwinV2-Tiny for Glaucoma Classification](https://huggingface.co/pamixsun/swinv2_tiny_for_glaucoma_classification)

<div class="my-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shadow-sm">
  <iframe
    src="https://pamixsun-glaucoma-screening.hf.space"
    title="Glaucoma Screening AI Demo"
    class="w-full h-[780px] border-0"
    loading="lazy"
  ></iframe>
</div>
