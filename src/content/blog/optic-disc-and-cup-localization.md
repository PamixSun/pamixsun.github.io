---
title: "Optic Disc and Cup Localization from Retinal Fundus Images via Deep Object Detection Networks"
description: "Formulating optic disc and cup segmentation as a one-step multi-object detection problem with objectness constraints for automated glaucoma screening."
pubDate: 2018-03-31
tags: ["Medical Imaging", "Computer Vision", "Glaucoma", "Object Detection"]
draft: false
heroImage: "/images/deepCDR/framework.jpg"
---

### Background

Glaucoma is the second leading cause of blindness worldwide, affecting tens of millions of people globally. Because optic nerve damage is irreversible, early detection is critical to preventing further vision loss. The cup-to-disc ratio (CDR) is a key clinical indicator for glaucoma diagnosis, making accurate segmentation of the optic disc (OD) and optic cup (OC) essential for automated screening.

### Object Detection-Based Method

![Optic Disc and Cup Localization Framework](/images/deepCDR/framework.jpg)

In this work, we formulate optic disc and optic cup segmentation as a multi-object detection problem, introducing objectness constraints to improve localization accuracy. Unlike traditional pixel-wise two-stage pipelines, we propose a clean, one-step approach to jointly localize and segment the optic disc and optic cup in retinal fundus images using deep object detection networks.

This formulation offers four key advantages:
1. **Joint localization:** The multi-object detection network models the spatial relationship between the optic disc and optic cup, localizing both structures simultaneously.
2. **High-level structural constraints:** Built-in objectness scores provide strong global shape and boundary constraints.
3. **Transfer learning friendly:** The end-to-end architecture learns discriminative features automatically and adapts well to small-scale medical datasets via transfer learning.
4. **Simplicity and deployability:** Compared with multi-stage architectures such as M-Net, our detection-based framework is conceptually simpler and easier to deploy in clinical pipelines.

Evaluated on the public ORIGA benchmark, our method outperforms existing baselines and achieves state-of-the-art segmentation accuracy. Furthermore, CDR measurements derived from our model deliver strong glaucoma screening performance on both the ORIGA and SCES datasets.

### Papers

- Xu Sun, Yanwu Xu, Mingkui Tan, Huazhu Fu, Wei Zhao, Tianyuan You, Jiang Liu. *Localizing Optic Disc and Cup for Glaucoma Screening via Deep Object Detection Networks* — The 5th International Workshop on Ophthalmic Medical Image Analysis (2018). [[PDF](/papers/sun2018localizing.pdf)]
