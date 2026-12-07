export interface ProjectLink {
  label: string;
  href: string;
  type: 'github' | 'demo' | 'model' | 'paper';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  featured: boolean;
  year: string;
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 'ha-johari-matrix',
    title: 'The HA-Johari Matrix',
    description:
      'A first-principles 2×2 mental model for human–AI collaboration—turning LLMs from generic assistants into genuine discovery partners.',
    tags: ['Mental Models', 'AI Engineering', 'LLMs'],
    thumbnail: '/images/ha-johari/image-en.jpeg',
    featured: true,
    year: '2026',
    links: [
      {
        label: 'Read Article',
        href: '/blog/ha-johari-framework',
        type: 'paper',
      },
    ],
  },
  {
    id: 'autonomous-ai-agents',
    title: 'Autonomous AI Agents & LLM-Wiki',
    description:
      'Enterprise agentic architecture with standardized MCP/tool-calling protocols, persistent memory, and automated LLM-Wiki knowledge workflows.',
    tags: ['AI Agents', 'MCP', 'TypeScript'],
    thumbnail: '/images/projects/agents.svg',
    featured: true,
    year: '2025–Present',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/PamixSun',
        type: 'github',
      },
    ],
  },
  {
    id: '3d-digital-human',
    title: '3D Digital Human & Talking-Head Pipeline',
    description:
      'End-to-end multimodal script-to-video and real-time 3D character synthesis pipeline combining neural lip-sync, expression control, and TTS.',
    tags: ['3D Vision', 'Multimodal', 'PyTorch'],
    thumbnail: '/images/projects/digital-human.svg',
    featured: true,
    year: '2024',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/PamixSun',
        type: 'github',
      },
    ],
  },
  {
    id: 'medical-vision-hf',
    title: 'Medical Vision Foundation Models',
    description:
      'Open-weight SegFormer and SwinV2 models for retinal optic disc/cup segmentation and automated glaucoma screening from fundus photography.',
    tags: ['SegFormer', 'SwinV2', 'Hugging Face'],
    thumbnail: '/images/deepCDR/framework.jpg',
    featured: true,
    year: '2024',
    links: [
      {
        label: 'SegFormer Model',
        href: 'https://huggingface.co/pamixsun/segformer_for_optic_disc_cup_segmentation',
        type: 'model',
      },
      {
        label: 'SwinV2 Model',
        href: 'https://huggingface.co/pamixsun/swinv2_tiny_for_glaucoma_classification',
        type: 'model',
      },
      {
        label: 'Demo',
        href: '/blog/glaucoma-screening-demo',
        type: 'demo',
      },
    ],
  },
  {
    id: 'fast-delong-roc',
    title: "Fast DeLong's ROC Analysis Tool",
    description:
      "O(N log N) mid-rank implementation of DeLong's algorithm for comparing correlated ROC curves, reducing runtime from quadratic to linearithmic.",
    tags: ['Statistics', 'MATLAB', 'IEEE SPL'],
    thumbnail: '/images/delong/image_1.png',
    featured: true,
    year: '2014',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/PamixSun/DeLongUI',
        type: 'github',
      },
      {
        label: 'Paper',
        href: '/papers/sun2014fast.pdf',
        type: 'paper',
      },
    ],
  },
];
