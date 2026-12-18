# Project Title

**Date Started:** 21 June 2024  
**Last Updated:** N/A  
**Status:** In Progress

---

## 1. Aim
To differentiate the Distance methods and see which one worked better on html tree structures.

## 2. Contents / Directory Map
A brief map of the files in the project and what each one does.
- `data/` — Input datasets (e.g., `blocks_matrix.json`, raw schemas)
- `src/` — Core scripts (e.g., `angleSimilarity.py`)
- `results/` — Outputs, logs, generated plots

## 3. Data & Setup
- **Environment:** Linux Ubuntu 24.04, Python 3.12.3, numpy, tkinter
- **Input format:** Shape, types, known quirks (e.g., zero-padded entries, variable lengths)
- **Preprocessing:** A separate program was used to extract the html and its screenshots from html files. Besides .csv has been created.

## 4. Methodology / Theory

Cosine Distance
Eigen values Distance
Angular Distance

All the above methods provides the mathematical way to check for the similarity between two square matrices of the same size. The information they provides is different for different method. I want to know which method provides the better similarity check or if I could use all three methods to check for the similarity between two matrices.

Since I am not using computer vision to differentiate between the designs, I am myself looking at the designs if they are actually similar. If this experiment is successful then it would be much faster than the LLM to create data for unsupervised learning. Besides it would be free except of computation cost.



---

## 5. Experiments Log
Lets Keep each experiment as a numbered, dated entry in chronological order. Let's not overwrite old ones—append new ones so we can trace what changed.

### Experiment 01: [Check which Distance method gave the better idea of two sections to be similar]
- **Date:** 20 August 2024
- **Hypothesis:** I was expecting that I would be able to find out the similar layout of two matrices if they match. This way I would be able to categories the sections and I could put those sections on my website builder UI so that users could select sections from the categories.
- **Setup / Script:** File name, function used, parameter values
- **Results:** Quantitative output (numbers, summary table, or link to plot
- **Observations:** This program worked but it looks like the layout of  a website doesn't just only depends on html structure but also on css properties. So I need to experiment more on that.
- **Conclusion / Decision:** modify for the next run

---

## 6. Summary of Key Findings
I am gonna create a concise table or bullet list comparing results across experiments once I have multiple runs.

| Exp # | Change / Method | Key Metric | Outcome |
|-------|-----------------|------------|---------|
| 01    | ...             | ...        | ...     |

## 7. Open Questions & Next Steps
- Unresolved bugs or mathematical issues
- Specific ideas to test next
