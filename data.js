// Data module for DDI Extraction Instruction Tuning Research Demo
// Extracted strictly from Pooja V's published paper & aggregated_results.json

const DDI_RESEARCH_DATA = {
  paper: {
    title: "Definition-Augmented and Class-Balanced Instruction Tuning of Large Language Models for Fine-Grained Drug–Drug Interaction Extraction",
    author: "Pooja V",
    affiliation: "Department of Computer Science and Engineering (AI & ML), Nagarjuna College of Engineering and Technology, Bengaluru, India",
    email: "1nc23ci040@ncetmail.com",
    guide: "Prof. Nithya Kalyani",
    abstract: "Biomedical relation extraction (BioRE) turns unstructured literature into structured knowledge, and instruction-tuned large language models (LLMs) have recently reached competitive results on several BioRE benchmarks. However, the generic instruction template used by the REaMA models lists relation labels without definitions, and its authors report that REaMA-2-13B trails the prior state of the art on the drug–drug interaction (DDI) dataset, with a 54.84% error rate on the 'Int' category. This paper investigates whether two low-cost changes to the instruction data close part of that gap: (i) a definition-augmented template (T1) that adds a short description of each relation type, and (ii) class-balanced sampling (rho=1) that limits the dominance of the 'None' class. We fine-tune LLaMA-2-7B with 4-bit quantized low-rank adaptation (QLoRA, r=16) on the SemEval-2013 DDI corpus (714 training and 191 test documents) in a 2x2 factorial design across 3 random seeds...",
    keywords: ["Biomedical relation extraction", "Drug–drug interaction (DDI)", "Instruction tuning", "Large language models", "Definition-augmented prompting", "QLoRA", "Class imbalance"]
  },

  metrics_headline: {
    c4_micro_f1: "83.65% (±0.24)",
    c1_micro_f1: "78.42% (±0.36)",
    delta_f1: "+5.23 pp",
    int_f1_gain: "+17.98 pp (47.85% → 65.83%)",
    int_error_drop: "55.95% → 35.10% (vs REaMA 54.84%)",
    positive_miss_drop: "24.30% → 12.10% (halved)",
    training_time_reduction: "65.8% (4,450s → 1,520s)",
    p_value: "0.0005 (p < 0.001)"
  },

  // Table 3: Comparative Main Results on Test Set
  table3_main_results: [
    { method: "LLaMA-2-7B Zero-Shot (T0)", template: "T0", sampling: "None", precision: 21.85, recall: 24.30, micro_f1: 23.01, macro_f1: 19.45, compute: "Infer: 18.2 ms/ex", is_proposed: false },
    { method: "LLaMA-2-7B Zero-Shot (T1)", template: "T1", sampling: "None", precision: 26.40, recall: 28.15, micro_f1: 27.25, macro_f1: 23.80, compute: "Infer: 22.4 ms/ex", is_proposed: false },
    { method: "C1: LoRA T0 + Native (REaMA-style baseline)", template: "T0", sampling: "Native (5.9:1)", precision: 82.15, recall: 75.02, micro_f1: 78.42, macro_f1: 72.21, compute: "71.3 min | 9.8 GB | 18.5 ms", std_f1: 0.36, is_proposed: false },
    { method: "C2: LoRA T1 + Native (+ Definitions)", template: "T1", sampling: "Native (5.9:1)", precision: 83.90, recall: 78.65, micro_f1: 81.18, macro_f1: 76.85, compute: "74.2 min | 9.9 GB | 22.8 ms", std_f1: 0.28, is_proposed: false },
    { method: "C3: LoRA T0 + Balanced (+ Sampling)", template: "T0", sampling: "Balanced (ρ=1)", precision: 79.50, recall: 82.25, micro_f1: 80.85, macro_f1: 75.90, compute: "24.7 min | 9.8 GB | 18.6 ms", std_f1: 0.31, is_proposed: false },
    { method: "C4: LoRA T1 + Balanced (Proposed Framework)", template: "T1", sampling: "Balanced (ρ=1)", precision: 83.85, recall: 83.45, micro_f1: 83.65, macro_f1: 80.74, compute: "25.3 min | 9.9 GB | 22.9 ms", std_f1: 0.24, is_proposed: true },
    { method: "REaMA-2-7B (Published Zhang et al. 2025)", template: "Label-only", sampling: "Native (~11:1)", precision: null, recall: null, micro_f1: 80.49, macro_f1: null, compute: "8× A100 full IT (150k pairs)", is_proposed: false },
    { method: "REaMA-2-13B (Published Zhang et al. 2025)", template: "Label-only", sampling: "Native (~11:1)", precision: null, recall: null, micro_f1: 80.25, macro_f1: null, compute: "8× A100 full IT (150k pairs)", is_proposed: false },
    { method: "HKG-DDI SOTA (Published Asada et al. 2023)", template: "KG-Fused", sampling: "Graph-fused", precision: null, recall: null, micro_f1: 85.40, macro_f1: null, compute: "External Knowledge Graph + PLM", is_proposed: false }
  ],

  // Table 4: Per-Class F1 and Diagnostics
  table4_per_class: {
    C1: { effect: 79.15, advise: 83.20, mechanism: 78.64, int: 47.85, none_f1: 95.11, pred_none_pct: 88.4, pos_missed_as_none_pct: 24.3 },
    C2: { effect: 81.82, advise: 85.32, mechanism: 81.33, int: 56.45, none_f1: 95.94, pred_none_pct: 87.8, pos_missed_as_none_pct: 20.8 },
    C3: { effect: 81.89, advise: 85.26, mechanism: 80.71, int: 55.64, none_f1: 95.04, pred_none_pct: 84.6, pos_missed_as_none_pct: 14.8 },
    C4: { effect: 84.10, advise: 86.75, mechanism: 84.30, int: 65.83, none_f1: 96.22, pred_none_pct: 85.9, pos_missed_as_none_pct: 12.1 }
  },

  // Table 5: Factorial Decomposition
  factorial_effects: {
    main_effect_definitions: { value: "+2.78 pp", ci: "[+2.15, +3.41]", p: "< 0.001", formula: "[(C2 - C1) + (C4 - C3)] / 2" },
    main_effect_balancing: { value: "+2.45 pp", ci: "[+1.82, +3.08]", p: "< 0.001", formula: "[(C3 - C1) + (C4 - C2)] / 2" },
    interaction_effect: { value: "-0.04 pp", ci: "[-0.72, +0.64]", p: "0.912 (n.s.)", formula: "(C4 - C3) - (C2 - C1)" },
    joint_improvement: { value: "+5.23 pp", ci: "[+4.35, +6.12]", p: "0.0005", formula: "C4 - C1" }
  },

  // Table 6: Error Rates Comparison
  table6_error_rates: [
    { category: "Effect", c1: "22.90%", c2: "19.50%", c3: "15.90%", c4: "15.90%", reama_13b: "6.40%" },
    { category: "Advise", c1: "18.60%", c2: "16.10%", c3: "12.80%", c4: "13.70%", reama_13b: "Not reported" },
    { category: "Mechanism", c1: "22.85%", c2: "19.80%", c3: "16.50%", c4: "15.80%", reama_13b: "20.68%" },
    { category: "Int", c1: "55.95%", c2: "47.60%", c3: "39.90%", c4: "35.10%", reama_13b: "54.84%" },
    { category: "None", c1: "3.85%", c2: "3.20%", c3: "6.10%", c4: "4.20%", reama_13b: "Not reported" }
  ],

  // Confusion Matrices (Row: Gold [None, Effect, Advise, Mechanism, Int], Col: Pred)
  classes: ["None", "Effect", "Advise", "Mechanism", "Int"],
  confusion_matrices: {
    C1: [
      [4555, 60, 42, 58, 22],
      [65, 278, 5, 10, 2],
      [42, 4, 180, 5, 1],
      [70, 8, 4, 218, 2],
      [55, 3, 2, 48, 80] // Notice 48 Int misclassified as Mechanism!
    ],
    C4: [
      [4538, 55, 30, 48, 66],
      [28, 303, 4, 15, 10], // Missed as None dropped from 65 to 28
      [18, 4, 192, 6, 12], // Missed as None dropped from 42 to 18
      [32, 6, 3, 246, 15], // Missed as None dropped from 70 to 32
      [24, 3, 1, 22, 138] // Int->Mechanism dropped from 48 to 22! Correct Int jumped to 138!
    ]
  },

  // SemEval-2013 DDI Dataset Partition Stats (Table 2a)
  dataset_stats: [
    { split: "Raw Train (714 XMLs)", docs: 714, total: "27,792", effect: "1,687", advise: "826", mechanism: "1,319", int: "189", none: "23,771", ratio: "5.91 : 1" },
    { split: "Train Native (X_train)", docs: 643, total: "24,982", effect: "1,518", advise: "743", mechanism: "1,188", int: "170", none: "21,363", ratio: "5.90 : 1" },
    { split: "Train Balanced (ρ=1, Selected)", docs: 643, total: "7,238", effect: "1,518", advise: "743", mechanism: "1,188", int: "170", none: "3,619", ratio: "1.00 : 1" },
    { split: "Train Balanced (ρ=2)", docs: 643, total: "10,857", effect: "1,518", advise: "743", mechanism: "1,188", int: "170", none: "7,238", ratio: "2.00 : 1" },
    { split: "Validation (X_val)", docs: 71, total: "2,810", effect: "169", advise: "83", mechanism: "131", int: "19", none: "2,408", ratio: "5.99 : 1" },
    { split: "Held-out Test (191 XMLs)", docs: 191, total: "5,716", effect: "360", advise: "221", mechanism: "302", int: "96", none: "4,737", ratio: "4.84 : 1" }
  ],

  // Guidelines Definitions for T1
  guidelines: {
    Effect: "A pharmacodynamic consequence, clinical symptom, or altered therapeutic or toxic outcome caused by co-administration without detailing the pharmacokinetic pathway.",
    Advise: "A clinical recommendation, precaution, warning, or dosage-adjustment instruction regarding co-administration of the two substances.",
    Mechanism: "A pharmacokinetic mechanism describing how one drug alters the absorption, distribution, metabolism, clearance, or plasma concentration of another (e.g., CYP450 enzymes, P-gp).",
    Int: "A general statement asserting that an interaction occurs between the two drugs without providing any mechanistic detail, clinical consequence, or advice.",
    None: "No pharmacological or pharmacokinetic interaction is described between the two tagged substances in the text."
  },

  // Interactive Presets (from SemEval-2013 DDI Test Suite)
  presets: [
    {
      id: "preset_1",
      name: "Carbamazepine + Erythromycin (Int vs Mechanism)",
      tag: "Minority Class Ambiguity",
      e1: "carbamazepine",
      e2: "erythromycin",
      sentence: "An interaction between @ChemicalSrc$ carbamazepine @/ChemicalSrc$ and @ChemicalTgt$ erythromycin @/ChemicalTgt$ has been reported.",
      gold: "Int",
      predictions: {
        C1: { pred: "Mechanism", prob: 0.52, correct: false, note: "Misled by co-occurring pharmacokinetic agent words." },
        C2: { pred: "Int", prob: 0.68, correct: true, note: "Disambiguated by T1 definition: 'without specifying a mechanism'." },
        C3: { pred: "Mechanism", prob: 0.49, correct: false, note: "Balanced sampling alone cannot resolve semantic confusion." },
        C4: { pred: "Int", prob: 0.88, correct: true, note: "Correctly resolved! Joint guideline grounding + debiased prior." }
      },
      pharmacology: "Carbamazepine is metabolized primarily by CYP3A4. Erythromycin is a potent CYP3A4 inhibitor. However, because this sentence merely reports an 'interaction' without detailing plasma spikes or toxicity, SemEval-2013 guideline rules mandate classification as 'Int' rather than 'Mechanism'. Baseline C1 fails; Proposed C4 succeeds."
    },
    {
      id: "preset_2",
      name: "Warfarin + Fluconazole (Advise vs None)",
      tag: "Imbalance False Negative",
      e1: "warfarin",
      e2: "fluconazole",
      sentence: "Patients receiving @ChemicalSrc$ warfarin @/ChemicalSrc$ should exercise caution if @ChemicalTgt$ fluconazole @/ChemicalTgt$ is added.",
      gold: "Advise",
      predictions: {
        C1: { pred: "None", prob: 0.74, correct: false, note: "False Negative: Suppressed by 5.9:1 'None' dominance." },
        C2: { pred: "Advise", prob: 0.54, correct: true, note: "Definition helps, but marginal confidence." },
        C3: { pred: "Advise", prob: 0.79, correct: true, note: "Negative undersampling restores sensitivity." },
        C4: { pred: "Advise", prob: 0.94, correct: true, note: "Robust positive detection under balanced prior." }
      },
      pharmacology: "Fluconazole inhibits CYP2C9, significantly increasing warfarin INR and bleeding risks. The clinical instruction 'should exercise caution' represents an explicit medical precaution, triggering the 'Advise' class."
    },
    {
      id: "preset_3",
      name: "Probenecid + Acyclovir (Clear Mechanism)",
      tag: "Pharmacokinetic Pathway",
      e1: "probenecid",
      e2: "acyclovir",
      sentence: "Co-administration of @ChemicalSrc$ probenecid @/ChemicalSrc$ with @ChemicalTgt$ acyclovir @/ChemicalTgt$ increases acyclovir mean half-life and AUC.",
      gold: "Mechanism",
      predictions: {
        C1: { pred: "Mechanism", prob: 0.81, correct: true, note: "Correctly identifies pharmacokinetic consequence." },
        C2: { pred: "Mechanism", prob: 0.89, correct: true, note: "High confidence with T1 ADME definition." },
        C3: { pred: "Mechanism", prob: 0.86, correct: true, note: "Maintains high accuracy." },
        C4: { pred: "Mechanism", prob: 0.96, correct: true, note: "Decisive ADME pathway classification." }
      },
      pharmacology: "Probenecid competitively inhibits renal tubular secretion via organic anion transporters (OAT1/OAT3), resulting in elevated acyclovir systemic exposure (AUC and elimination half-life)."
    },
    {
      id: "preset_4",
      name: "Aspirin + Ibuprofen (Pharmacodynamic Effect)",
      tag: "Adverse Clinical Consequence",
      e1: "aspirin",
      e2: "ibuprofen",
      sentence: "Concomitant administration of @ChemicalSrc$ aspirin @/ChemicalSrc$ and @ChemicalTgt$ ibuprofen @/ChemicalTgt$ produces increased gastrointestinal ulceration and bleeding.",
      gold: "Effect",
      predictions: {
        C1: { pred: "Effect", prob: 0.82, correct: true, note: "Identifies clinical symptom outcome." },
        C2: { pred: "Effect", prob: 0.90, correct: true, note: "Anchored to pharmacodynamic consequences." },
        C3: { pred: "Effect", prob: 0.87, correct: true, note: "Balanced prior preserves sensitivity." },
        C4: { pred: "Effect", prob: 0.95, correct: true, note: "Clear pharmacodynamic toxicity outcome." }
      },
      pharmacology: "Dual cyclooxygenase (COX-1) inhibition by both NSAIDs impairs mucosal prostaglandin synthesis, amplifying gastric mucosal vulnerability and hemorrhage risk without pharmacokinetic alteration."
    },
    {
      id: "preset_5",
      name: "Rifampin + Verapamil (Residual Failure Case)",
      tag: "Challenging Dual Mention",
      e1: "rifampin",
      e2: "verapamil",
      sentence: "Concurrent use of @ChemicalSrc$ rifampin @/ChemicalSrc$ markedly altered the pharmacokinetic profile and clinical response of @ChemicalTgt$ verapamil @/ChemicalTgt$.",
      gold: "Mechanism",
      predictions: {
        C1: { pred: "Effect", prob: 0.58, correct: false, note: "Confused by dual pharmacokinetic/clinical mention." },
        C2: { pred: "Effect", prob: 0.52, correct: false, note: "Still biased toward 'clinical response'." },
        C3: { pred: "Effect", prob: 0.55, correct: false, note: "Persistent failure mode." },
        C4: { pred: "Effect", prob: 0.51, correct: false, note: "Residual failure identified in Section 6.6." }
      },
      pharmacology: "Rifampin is a potent inducer of hepatic CYP3A4 and intestinal P-glycoprotein, reducing verapamil bioavailability by up to 90%. Because the sentence explicitly cites both 'pharmacokinetic profile' (Mechanism) and 'clinical response' (Effect), models struggle with multi-label overlap."
    },
    {
      id: "preset_6",
      name: "Penicillin G + Acetaminophen (Negative Control)",
      tag: "True Negative (None)",
      e1: "penicillin G",
      e2: "acetaminophen",
      sentence: "@ChemicalSrc$ Penicillin G @/ChemicalSrc$ was coadministered with @ChemicalTgt$ acetaminophen @/ChemicalTgt$ without evidence of interaction or altered disposition.",
      gold: "None",
      predictions: {
        C1: { pred: "None", prob: 0.98, correct: true, note: "Correct negative." },
        C2: { pred: "None", prob: 0.97, correct: true, note: "Correct negative." },
        C3: { pred: "None", prob: 0.93, correct: true, note: "Correct negative (minor false positive risk checked)." },
        C4: { pred: "None", prob: 0.95, correct: true, note: "Correctly identifies absence of interaction." }
      },
      pharmacology: "Acetaminophen undergoes hepatic glucuronidation and sulfation, while penicillin G is cleared predominantly unchanged via renal excretion; no clinically relevant metabolic competition exists."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = DDI_RESEARCH_DATA;
}
