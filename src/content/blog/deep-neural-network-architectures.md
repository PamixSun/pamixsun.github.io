---
title: "Deep Neural Network Architectures: A Milestone Reading List (2012–2026)"
description: "Curated reading list of milestone deep learning architectures—from classic CNNs, object detectors, and segmentation networks to Transformers, LLMs, multimodal models, diffusion, and reasoning agents."
pubDate: 2018-06-05
updatedDate: 2026-12-07
tags: ["Deep Learning", "Computer Vision", "Foundation Models", "Transformers", "LLMs", "Reading List"]
draft: false
---

A curated reading list of milestone deep neural network architectures from 2012 to 2026—spanning classic convolutional backbones, object detection, semantic segmentation, Vision Transformers, Large Language Models, multimodal foundation models, diffusion/flow-based generative models, and agentic reasoning systems.

*(An archive of the original 2012–2018 vision papers is available [here](https://pan.baidu.com/s/1qnY9pT7nLY45srkYrmK_vQ).)*

---

### I. Classic Image Recognition (2012–2018)

**AlexNet**:
Krizhevsky, Alex, Ilya Sutskever, and Geoffrey E. Hinton. "Imagenet classification with deep convolutional neural networks." In *Advances in neural information processing systems*, pp. 1097-1105. 2012.

**NiN**:
Lin, Min, Qiang Chen, and Shuicheng Yan. "Network in network." *arXiv preprint arXiv:1312.4400* (2013).

**ZFNet**:
Zeiler, Matthew D., and Rob Fergus. "Visualizing and understanding convolutional networks." In *European conference on computer vision*, pp. 818-833. Springer, Cham, 2014.

**VGGNet**:
Simonyan, Karen, and Andrew Zisserman. "Very deep convolutional networks for large-scale image recognition." *arXiv preprint arXiv:1409.1556* (2014).

**GoogLeNet (Inception)**:
- Szegedy, Christian, Wei Liu, Yangqing Jia, Pierre Sermanet, Scott Reed, Dragomir Anguelov, Dumitru Erhan, Vincent Vanhoucke, and Andrew Rabinovich. "Going deeper with convolutions." CVPR, 2015.
- Ioffe, Sergey, and Christian Szegedy. "Batch normalization: Accelerating deep network training by reducing internal covariate shift." *arXiv preprint arXiv:1502.03167* (2015).
- Szegedy, Christian, Vincent Vanhoucke, Sergey Ioffe, Jon Shlens, and Zbigniew Wojna. "Rethinking the inception architecture for computer vision." In *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition*, pp. 2818-2826. 2016.
- Szegedy, Christian, Sergey Ioffe, Vincent Vanhoucke, and Alexander A. Alemi. "Inception-v4, inception-resnet and the impact of residual connections on learning." In *AAAI*, vol. 4, p. 12. 2017.

**Xception**:
Chollet, François. "Xception: Deep learning with depthwise separable convolutions." *CVPR* (2017).

**ResNet**:
He, Kaiming, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. "Deep residual learning for image recognition." In *Proceedings of the IEEE conference on computer vision and pattern recognition*, pp. 770-778. 2016.

**ResNeXt**:
Xie, Saining, Ross Girshick, Piotr Dollár, Zhuowen Tu, and Kaiming He. "Aggregated residual transformations for deep neural networks." In *Computer Vision and Pattern Recognition (CVPR)*, pp. 5987-5995. IEEE, 2017.

**DenseNet**:
Huang, Gao, Zhuang Liu, Kilian Q. Weinberger, and Laurens van der Maaten. "Densely connected convolutional networks." In *Proceedings of the IEEE conference on computer vision and pattern recognition*. 2017.

**SqueezeNet**:
Iandola, Forrest N., Song Han, Matthew W. Moskewicz, Khalid Ashraf, William J. Dally, and Kurt Keutzer. "SqueezeNet: AlexNet-level accuracy with 50x fewer parameters and < 0.5 MB model size." *arXiv preprint arXiv:1602.07360* (2016).

**SENet**:
Hu, Jie, Li Shen, and Gang Sun. "Squeeze-and-excitation networks." *CVPR* (2018).

**MobileNet**:
- Howard, Andrew G., Menglong Zhu, Bo Chen, Dmitry Kalenichenko, Weijun Wang, Tobias Weyand, Marco Andreetto, and Hartwig Adam. "Mobilenets: Efficient convolutional neural networks for mobile vision applications." *arXiv preprint arXiv:1704.04861* (2017).
- Sandler, Mark, Andrew Howard, Menglong Zhu, Andrey Zhmoginov, and Liang-Chieh Chen. "MobileNetV2: Inverted Residuals and Linear Bottlenecks." *CVPR* (2018).

**ShuffleNet**:
Zhang, Xiangyu, Xinyu Zhou, Mengxiao Lin, and Jian Sun. "Shufflenet: An extremely efficient convolutional neural network for mobile devices." *CVPR* (2018).

**Dual Path Nets**:
Chen, Yunpeng, Jianan Li, Huaxin Xiao, Xiaojie Jin, Shuicheng Yan, and Jiashi Feng. "Dual path networks." In *Advances in Neural Information Processing Systems*, pp. 4470-4478. 2017.

---

### II. Classic Object Detection (2014–2018)

#### Two-Stage Methods

**R-CNN**:
Girshick, Ross, Jeff Donahue, Trevor Darrell, and Jitendra Malik. "Region-based convolutional networks for accurate object detection and segmentation." *IEEE TPAMI* 38, no. 1 (2016): 142-158.

**SPP-Net**:
He, Kaiming, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. "Spatial pyramid pooling in deep convolutional networks for visual recognition." *IEEE TPAMI* 37, no. 9 (2015): 1904-1916.

**Fast R-CNN**:
Girshick, Ross. "Fast R-CNN." In *ICCV*, pp. 1440-1448. IEEE, 2015.

**Faster R-CNN**:
Ren, Shaoqing, Kaiming He, Ross Girshick, and Jian Sun. "Faster R-CNN: Towards real-time object detection with region proposal networks." In *NeurIPS*, pp. 91-99. 2015.

**R-FCN**:
Dai, Jifeng, Yi Li, Kaiming He, and Jian Sun. "R-FCN: Object detection via region-based fully convolutional networks." In *NeurIPS*, pp. 379-387. 2016.

**FPN**:
Lin, Tsung-Yi, Piotr Dollár, Ross Girshick, Kaiming He, Bharath Hariharan, and Serge Belongie. "Feature pyramid networks for object detection." In *CVPR*. 2017.

**Mask R-CNN**:
He, Kaiming, Georgia Gkioxari, Piotr Dollár, and Ross Girshick. "Mask R-CNN." In *ICCV*, pp. 2980-2988. IEEE, 2017.

**Light-Head R-CNN**:
Li, Zeming, Chao Peng, Gang Yu, Xiangyu Zhang, Yangdong Deng, and Jian Sun. "Light-Head R-CNN: In Defense of Two-Stage Object Detector." *arXiv preprint arXiv:1711.07264* (2017).

#### One-Stage Methods

**OverFeat**:
Sermanet, Pierre, David Eigen, Xiang Zhang, Michaël Mathieu, Robert Fergus, and Yann LeCun. "Overfeat: Integrated recognition, localization and detection using convolutional networks." *ICLR* (2014).

**YOLO / YOLOv2 & YOLO9000**:
- Redmon, Joseph, Santosh Divvala, Ross Girshick, and Ali Farhadi. "You only look once: Unified, real-time object detection." In *CVPR*, pp. 779-788. 2016.
- Redmon, Joseph, and Ali Farhadi. "YOLO9000: Better, Faster, Stronger." In *CVPR*, pp. 6517-6525. IEEE, 2017.

**SSD / DSSD**:
- Liu, Wei, Dragomir Anguelov, Dumitru Erhan, Christian Szegedy, Scott Reed, Cheng-Yang Fu, and Alexander C. Berg. "SSD: Single shot multibox detector." In *ECCV*, pp. 21-37. 2016.
- Fu, Cheng-Yang, Wei Liu, Ananth Ranga, Ambrish Tyagi, and Alexander C. Berg. "DSSD: Deconvolutional single shot detector." *arXiv preprint arXiv:1701.06659* (2017).

**RetinaNet (Focal Loss)**:
Lin, Tsung-Yi, Priya Goyal, Ross Girshick, Kaiming He, and Piotr Dollár. "Focal loss for dense object detection." In *ICCV* (2017).

---

### III. Classic Semantic Segmentation (2015–2018)

**FCNs**:
Long, Jonathan, Evan Shelhamer, and Trevor Darrell. "Fully convolutional networks for semantic segmentation." In *CVPR*, pp. 3431-3440. 2015.

**U-Net**:
Ronneberger, Olaf, Philipp Fischer, and Thomas Brox. "U-Net: Convolutional networks for biomedical image segmentation." In *MICCAI*, pp. 234-241. 2015.

**SegNet**:
Badrinarayanan, Vijay, Alex Kendall, and Roberto Cipolla. "SegNet: A deep convolutional encoder-decoder architecture for image segmentation." *IEEE TPAMI* 39, no. 12 (2017): 2481-2495.

**Dilated Convolutions**:
Yu, Fisher, and Vladlen Koltun. "Multi-scale context aggregation by dilated convolutions." In *ICLR*. 2015.

**DeepLab (v1–v3+)**:
- Chen, Liang-Chieh, George Papandreou, Iasonas Kokkinos, Kevin Murphy, and Alan L. Yuille. "Semantic image segmentation with deep convolutional nets and fully connected CRFs." *ICLR* (2015).
- Chen, Liang-Chieh, George Papandreou, Iasonas Kokkinos, Kevin Murphy, and Alan L. Yuille. "DeepLab: Semantic Image Segmentation with Deep Convolutional Nets, Atrous Convolution, and Fully Connected CRFs." *IEEE TPAMI* (2017).
- Chen, Liang-Chieh, George Papandreou, Florian Schroff, and Hartwig Adam. "Rethinking atrous convolution for semantic image segmentation." *arXiv preprint arXiv:1706.05587* (2017).
- Chen, Liang-Chieh, Yukun Zhu, George Papandreou, Florian Schroff, and Hartwig Adam. "Encoder-decoder with atrous separable convolution for semantic image segmentation." *ECCV* (2018).

**PSPNet**:
Zhao, Hengshuang, Jianping Shi, Xiaojuan Qi, Xiaogang Wang, and Jiaya Jia. "Pyramid scene parsing network." In *CVPR*, pp. 2881-2890. 2017.

---

### IV. Modern Vision Backbones, Self-Supervised Learning & Foundation Segmentation (2019–2025)

**EfficientNet**:
Tan, Mingxing, and Quoc V. Le. "EfficientNet: Rethinking model scaling for convolutional neural networks." In *ICML* (2019).

**DETR (End-to-End Object Detection with Transformers)**:
Carion, Nicolas, Francisco Massa, Gabriel Synnaeve, Nicolas Usunier, Alexander Kirillov, and Sergey Zagoruyko. "End-to-end object detection with transformers." In *ECCV* (2020).

**Vision Transformer (ViT)**:
Dosovitskiy, Alexey, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, et al. "An image is worth 16x16 words: Transformers for image recognition at scale." *ICLR* (2021).

**Swin Transformer (v1 & v2)**:
- Liu, Ze, Yutong Lin, Yue Cao, Han Hu, Yixuan Wei, Zheng Zhang, Stephen Lin, and Baining Guo. "Swin Transformer: Hierarchical vision transformer using shifted windows." In *ICCV* (2021).
- Liu, Ze, Han Hu, Yutong Lin, Zhuliang Yao, Zhenda Xie, Yixuan Wei, Jia Ning, et al. "Swin Transformer V2: Scaling up capacity and resolution." In *CVPR* (2022).

**SegFormer**:
Xie, Enze, Wenhai Wang, Zhiding Yu, Anima Anandkumar, Jose M. Alvarez, and Ping Luo. "SegFormer: Simple and efficient design for semantic segmentation with transformers." In *NeurIPS* (2021).

**ConvNeXt**:
Liu, Zhuang, Hanzi Mao, Chao-Yuan Wu, Christoph Feichtenhofer, Trevor Darrell, and Saining Xie. "A ConvNet for the 2020s." In *CVPR* (2022).

**MAE (Masked Autoencoders)**:
He, Kaiming, Xinlei Chen, Saining Xie, Yanghao Li, Piotr Dollár, and Ross Girshick. "Masked autoencoders are scalable vision learners." In *CVPR* (2022).

**Mask2Former**:
Cheng, Bowen, Ishan Misra, Alexander G. Schwing, Alexander Kirillov, and Rohit Girdhar. "Masked-attention mask transformer for universal image segmentation." In *CVPR* (2022).

**DINO / DINOv2**:
- Caron, Mathilde, Hugo Touvron, Ishan Misra, Hervé Jégou, Julien Mairal, Piotr Bojanowski, and Armand Joulin. "Emerging properties in self-supervised vision transformers." In *ICCV* (2021).
- Oquab, Maxime, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, et al. "DINOv2: Learning robust visual features without supervision." *TMLR* (2024).

**Segment Anything (SAM & SAM 2)**:
- Kirillov, Alexander, Eric Mintun, Nikhila Ravi, Hanzi Mao, Chloe Rolland, Laura Gustafson, Tete Xiao, et al. "Segment anything." In *ICCV* (2023).
- Ravi, Nikhila, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, et al. "SAM 2: Segment anything in images and videos." *ICLR* (2025).

**RT-DETR & Modern Open-Vocabulary Detection**:
- Zhao, Yian, Wenyu Lv, Shangliang Xu, Jinman Wei, Guanzhong Wang, Qingqing Dang, Yi Liu, and Jie Chen. "DETRs beat YOLOs on real-time object detection." In *CVPR* (2024).
- Cheng, Tianheng, Lin Song, Yixiao Ge, Wenyu Liu, Xinggang Wang, and Ying Shan. "YOLO-World: Real-time open-vocabulary object detection." In *CVPR* (2024).

---

### V. Transformers, Large Language Models & Test-Time Reasoning (2017–2026)

**The Transformer**:
Vaswani, Ashish, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. "Attention is all you need." In *NeurIPS* (2017).

**BERT & T5 (Encoder / Encoder–Decoder Pretraining)**:
- Devlin, Jacob, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. "BERT: Pre-training of deep bidirectional transformers for language understanding." In *NAACL* (2019).
- Raffel, Colin, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. "Exploring the limits of transfer learning with a unified text-to-text transformer." *JMLR* (2020).

**GPT-2 & GPT-3 (In-Context Learning)**:
- Radford, Alec, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. "Language models are unsupervised multitask learners." *OpenAI Blog* (2019).
- Brown, Tom, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, et al. "Language models are few-shot learners." In *NeurIPS* (2020).

**Scaling Laws & Chinchilla**:
- Kaplan, Jared, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. "Scaling laws for neural language models." *arXiv preprint arXiv:2001.08361* (2020).
- Hoffmann, Jordan, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, et al. "Training compute-optimal large language models." In *NeurIPS* (2022).

**LoRA (Parameter-Efficient Fine-Tuning)**:
Hu, Edward J., Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. "LoRA: Low-rank adaptation of large language models." In *ICLR* (2022).

**InstructGPT (RLHF) & DPO**:
- Ouyang, Long, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, et al. "Training language models to follow instructions with human feedback." In *NeurIPS* (2022).
- Rafailov, Rafael, Archit Sharma, Eric Mitchell, Christopher D. Manning, Stefano Ermon, and Chelsea Finn. "Direct preference optimization: Your language model is secretly a reward model." In *NeurIPS* (2023).

**FlashAttention (IO-Aware Exact Attention)**:
Dao, Tri, Dan Fu, Stefano Ermon, Atri Rudra, and Christopher Ré. "FlashAttention: Fast and memory-efficient exact attention with IO-awareness." In *NeurIPS* (2022).

**LLaMA & Llama 3 (Open-Weight LLM Foundations)**:
- Touvron, Hugo, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, et al. "LLaMA: Open and efficient foundation language models." *arXiv preprint arXiv:2302.13971* (2023).
- Grattafiori, Aaron, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, et al. "The Llama 3 herd of models." *arXiv preprint arXiv:2407.21783* (2024).

**Mixture of Experts (Mixtral & DeepSeek-V3)**:
- Jiang, Albert Q., Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, et al. "Mixtral of experts." *arXiv preprint arXiv:2401.04088* (2024).
- DeepSeek-AI. "DeepSeek-V3 Technical Report." *arXiv preprint arXiv:2412.19437* (2024).

**State Space Models (Mamba)**:
Gu, Albert, and Tri Dao. "Mamba: Linear-time sequence modeling with selective state spaces." *COLM* (2024).

**Test-Time Compute & RL Reasoning (OpenAI o1 & DeepSeek-R1)**:
- OpenAI. "Learning to reason with LLMs." *OpenAI Technical Report* (2024).
- DeepSeek-AI. "DeepSeek-R1: Incentivizing reasoning capability in LLMs via reinforcement learning." *Nature* / *arXiv preprint arXiv:2501.12948* (2025).

---

### VI. Multimodal Foundation Models (2021–2026)

**CLIP (Contrastive Language–Image Pretraining)**:
Radford, Alec, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, et al. "Learning transferable visual models from natural language supervision." In *ICML* (2021).

**Flamingo & BLIP-2**:
- Alayrac, Jean-Baptiste, Jeff Donahue, Pauline Luc, Antoine Miech, Iain Barr, Yana Hasson, Karel Lenc, et al. "Flamingo: a visual language model for few-shot learning." In *NeurIPS* (2022).
- Li, Junnan, Dongxu Li, Silvio Savarese, and Steven Hoi. "BLIP-2: Bootstrapping language-image pre-training with frozen image encoders and large language models." In *ICML* (2023).

**LLaVA (Visual Instruction Tuning)**:
Liu, Haotian, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. "Visual instruction tuning." In *NeurIPS* (2023).

**Native Multimodal & Omni Models (GPT-4 / Gemini / Qwen-VL)**:
- OpenAI. "GPT-4 Technical Report." *arXiv preprint arXiv:2303.08774* (2023).
- Gemini Team, Google. "Gemini: A family of highly capable multimodal models." *arXiv preprint arXiv:2312.11805* (2023).
- Bai, Shuai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, et al. "Qwen2.5-VL Technical Report." *arXiv preprint arXiv:2502.13923* (2025).

---

### VII. Diffusion, Flow Matching & 3D/Video Generation (2020–2026)

**DDPM & DDIM**:
- Ho, Jonathan, Ajay Jain, and Pieter Abbeel. "Denoising diffusion probabilistic models." In *NeurIPS* (2020).
- Song, Jiaming, Chenlin Meng, and Stefano Ermon. "Denoising diffusion implicit models." In *ICLR* (2021).

**Latent Diffusion Models (Stable Diffusion)**:
Rombach, Robin, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. "High-resolution image synthesis with latent diffusion models." In *CVPR* (2022).

**DiT (Scalable Diffusion Transformers)**:
Peebles, William, and Saining Xie. "Scalable diffusion models with transformers." In *ICCV* (2023).

**Flow Matching & Rectified Flow**:
- Lipman, Yaron, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. "Flow matching for generative modeling." In *ICLR* (2023).
- Esser, Patrick, Sumith Kulal, Andreas Blattmann, Rahim Entezari, Jonas Müller, Harry Saini, Yam Levi, et al. "Scaling rectified flow transformers for high-resolution image synthesis." In *ICML* (2024).

**3D Gaussian Splatting (Real-Time Radiance Fields)**:
Kerbl, Bernhard, Georgios Kopanas, Thomas Leimkühler, and George Drettakis. "3D Gaussian Splatting for real-time radiance field rendering." *ACM Transactions on Graphics (SIGGRAPH)* (2023).

**Video Diffusion & World Simulators (Sora)**:
Brooks, Tim, Bill Peebles, Connor Holmes, Will DePue, Yufei Guo, Li Jing, David Schnurr, et al. "Video generation models as world simulators." *OpenAI Technical Report* (2024).

---

### VIII. Reasoning, Tool-Use & Agentic Systems (2022–2026)

**Chain-of-Thought Prompting**:
Wei, Jason, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed Chi, Quoc Le, and Denny Zhou. "Chain-of-thought prompting elicits reasoning in large language models." In *NeurIPS* (2022).

**ReAct (Synergizing Reasoning and Acting)**:
Yao, Shunyu, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. "ReAct: Synergizing reasoning and acting in language models." In *ICLR* (2023).

**Toolformer**:
Schick, Timo, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. "Toolformer: Language models can teach themselves to use tools." In *NeurIPS* (2023).

**Tree of Thoughts**:
Yao, Shunyu, Dian Yu, Jeffrey Zhao, Izhak Shafran, Tom Griffiths, Yuan Cao, and Karthik Narasimhan. "Tree of thoughts: Deliberate problem solving with large language models." In *NeurIPS* (2023).

**SWE-bench & SWE-agent (Autonomous Software Engineering)**:
- Jimenez, Carlos E., John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. "SWE-bench: Can language models resolve real-world GitHub issues?" In *ICLR* (2024).
- Yang, John, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. "SWE-agent: Agent-computer interfaces enable automated software engineering." In *NeurIPS* (2024).
