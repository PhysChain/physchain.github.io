# PhysChain: Self-Evolving Chain-of-Action Reasoning in Robotic Manipulation

**Bocheng Pan<sup>1\*</sup>, Xingyu Gao<sup>1†</sup>, Qi Guo<sup>1</sup>, Chengde Tang<sup>2</sup>, Jianlong Fu<sup>3</sup>**

<sup>1</sup>Chinese Academy of Sciences &nbsp;·&nbsp; <sup>2</sup>Beijing Institute of Technology &nbsp;·&nbsp; <sup>3</sup>Microsoft Research Asia  
<sub><sup>\*</sup>Research conducted during an internship at Microsoft Research Asia. &nbsp;·&nbsp; <sup>†</sup>Corresponding author.</sub>

[![Project Page](https://img.shields.io/badge/Project%20Page-physchain.github.io-c84b24?style=flat-square)](https://physchain.github.io/)
[![Paper PDF](https://img.shields.io/badge/Paper-PDF%20(with%20Appendix)-176b4f?style=flat-square)](https://physchain.github.io/assets/papers/PhysChain_Paper.pdf)
[![Code](https://img.shields.io/badge/Code-Coming%20Soon-2c436b?style=flat-square)](https://github.com/PhysChain/PhysChain)

> **Code Coming Soon** — Official code repository: [PhysChain/PhysChain](https://github.com/PhysChain/PhysChain). The full PhysChain RSI implementation, distilled physical memory banks, and evaluation scripts for RoboDojo, CALVIN, and Franka Emika will be released soon.

---

## Overview

Recursive Self-Improvement (RSI) enables robots to improve their behaviors through experience from previous attempts. Existing approaches primarily optimize action sequences to raise task-specific success rates, yet often fail to capture the underlying physical reasons behind action outcomes—limiting knowledge transfer across tasks and environments.

**PhysChain** compresses rollout episodes into cross-task **Physical Context** and task-specific **Action–Effect (A–E) Pairs**, induces explicit physical preconditions through dual-stream reasoning, and constructs scene-grounded **Action Chains** that transfer zero-shot across tasks, simulators (**CALVIN** ↔ **RoboDojo**), and real-world **Franka Emika** manipulation.

![PhysChain Overview](assets/figures/top.png)

## Key Highlights

- **CALVIN ABC→D (1,000 five-instruction chains)**: **4.79** average chain length and **92.3%** 5/5 completion (`+1.06` over π<sub>0.5</sub>, `+0.31` over PhyAgentOS).
- **RoboDojo (42 simulation tasks)**: **61.73** overall Score and **56.67%** SR (`+11.4%` relative Score gain and `+19.4%` on Long-Horizon tasks).
- **Zero-Shot Cross-Domain & Sim-to-Real Transfer**:
  - CALVIN → RoboDojo: **40.6** Score (vs. 28.8 Astra-only, 32.4 PhyAgentOS)
  - RoboDojo → CALVIN: **4.2** Avg. Length (vs. 3.6 Astra-only, 3.8 PhyAgentOS)
  - RoboDojo → Real-World Franka (4-layer house assembly): **2.5** layers zero-shot → **3.1** layers after adaptation (vs. 1.2 Astra-only)

## Code Release

**Code coming soon.** We are cleaning up the training-free RSI engine, benchmark runners (RoboDojo & CALVIN), distilled physical memory banks, and real-world Franka scripts for public release.

## Repository Contents

- `index.html`, `styles.css`, `app.js` — Interactive project page deployed on GitHub Pages ([visit live site](https://physchain.github.io/)).
- `assets/papers/PhysChain_Paper.pdf` — Full preprint with Appendix A–F.
- `assets/videos/` — Synchronized RoboDojo (3-view 1×), CALVIN 5/5 chains, and real-world Franka manipulation & force-feedback rollouts.

## Citation

```bibtex
@misc{pan2026physchain,
  title         = {PhysChain: Self-Evolving Chain-of-Action Reasoning in Robotic Manipulation},
  author        = {Bocheng Pan and Xingyu Gao and Qi Guo and Chengde Tang and Jianlong Fu},
  year          = {2026},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://physchain.github.io/}
}
```
