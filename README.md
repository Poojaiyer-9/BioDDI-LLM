# DDI Extraction Instruction Tuning — Web Application Demo

Interactive web application and live scientific demonstration for the research project:
> **"Definition-Augmented and Class-Balanced Instruction Tuning of Large Language Models for Fine-Grained Drug–Drug Interaction Extraction"**  
> **Author:** Pooja V  
> **Department:** Computer Science and Engineering (AI & ML), Nagarjuna College of Engineering and Technology, Bengaluru, India  
> **Project Guide:** Prof. Nithya Kalyani

---

## Features

1. **Interactive DDI Live Playground**:
   - Presets from the official SemEval-2013 DDI benchmark (Carbamazepine + Erythromycin, Warfarin + Fluconazole, Probenecid + Acyclovir, Aspirin + Ibuprofen, Rifampin + Verapamil, Penicillin + Acetaminophen).
   - Custom sentence editor with entity tag helper buttons (`@ChemicalSrc$` and `@ChemicalTgt$`).
   - Model condition selector ($C_1$ Baseline, $C_2$ Def-Only, $C_3$ Bal-Only, $C_4$ Proposed, Zero-Shot Base).
   - Real-time probability bar distribution across candidate categories (`Effect`, `Advise`, `Mechanism`, `Int`, `None`).
   - SemEval-2013 Guideline Rule citation and pharmacokinetic rationale explanation.
   - Raw prompt inspector modal comparing $T_0$ (label-only) vs $T_1$ (definition-augmented).
   - Gemini AI Deep Clinical Explainer integration for ADME / CYP450 enzyme interaction analysis.

2. **Benchmark Results Dashboard**:
   - Complete Table 3 (Micro-P, Micro-R, Micro-F1, Macro-F1 across all models, Baselines, and SOTA).
   - Table 2a (SemEval-2013 DDI corpus split statistics).
   - Table 2 (QLoRA 4-bit NF4 hyperparameters, 33.55M parameters, 0.49% trainable).

3. **Factorial & Error Analysis Dashboard**:
   - Table 5 two-way ANOVA decomposition (+2.78 pp definitions, +2.45 pp balancing, -0.04 pp interaction, $p = 0.0005$).
   - Table 6 per-category error rates showing `Int` error drop from 55.95% to 35.10%.
   - Interactive 5×5 confusion matrix heatmap (toggle between $C_1$ and $C_4$).

4. **Paper & Artifacts Hub**:
   - One-click download of the formatted Word manuscript (`.docx`).
   - Direct access to high-resolution 300 DPI figures and `aggregated_results.json`.
   - BibTeX citation generator with copy-to-clipboard.
   - CRediT contributor taxonomy and ethics disclosure.

---

## How to Run the Web Application

### Option A: Direct Browser Launch (No Installation Required)
Simply double-click or open [index.html](file:///C:/Users/Hp/.gemini/antigravity/scratch/ddi_re_instruction_tuning/web_demo/index.html) in any modern web browser (Chrome, Edge, Firefox, Safari).

### Option B: Local Web Server
Open terminal in this directory and run:
```bash
python server.py
```
This serves the application at `http://localhost:8000` and automatically opens your default browser.
