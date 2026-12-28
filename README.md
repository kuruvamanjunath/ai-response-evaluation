# Pairwise · AI Response Evaluator

A browser-based practice project for comparing sample answers in Telugu and English. A human reviewer scores the answers. The app does not call an AI model or verify facts automatically.

## Run locally

Keep index.html, style.css and script.js together and open index.html in a modern browser. No installation, account or API key is required.

## Review a pair

1. Choose a language. Switching languages resets the unsaved ratings.
2. Rate both answers on accuracy, relevance, clarity and language quality from 1 to 5.
3. Each criterion has equal weight. For example, 5 + 4 + 4 + 5 gives 18/20. Equal totals produce a tie.
4. Choose Save & next. Three examples per language repeat after the last question.
5. Open History to export all answers, individual scores and results as UTF-8 CSV.

History uses browser local storage when available. It does not sync between devices. Download the CSV before clearing browser data.

## Implementation

- HTML and CSS provide a responsive two-card layout.
- JavaScript manages ratings, validates completion and compares totals.
- To add questions, edit the samples array in script.js. Each entry contains a question followed by answers A and B.

## Manual test

Give A four 5s and B four 3s. Check that A wins 20 to 12. Save, reload, then check History. Repeat with equal scores to verify a tie.
