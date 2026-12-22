# Adjacency Matrix Creation

Converts an HTML tree, exported as JSON nodes, into adjacency matrices with encoded tag names, and prepares character-level text encodings and label CSVs for machine learning experiments.

## Files
- `main.py`: builds an adjacency array for each node of the HTML tree
- `gethtmltags.py`: writes the list of HTML tags to `html-tags.txt`
- `textEncoding.py`: one-hot encodes node text, character by character
- `createlabels.py`: collects node labels into `labels.csv`
- `result.txt`: example output for `test.html`

## Matrix format
[Describe one node's matrix: its shape and what each row holds, for example "2 × N: the first row is node numbers, the second row is the encoded tag of the parent".]

## Input
[Where the JSON comes from: the HTML tree export made by `html-section-dataset-pipeline`.]

## Status
Experimental.
