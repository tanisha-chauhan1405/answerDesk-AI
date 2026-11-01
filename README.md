# AnswerDesk AI — Frontend Prototype

A responsive, frontend-only prototype for an institute helpdesk aimed at IT and coding institutes. It demonstrates how prospective students could find course information and how administrators could inspect a sample knowledge base and query activity.

> **Prototype disclaimer:** All institute details, documents, chatbot responses, queries, and analytics are fictional sample data. Chat responses are matched to predefined JavaScript rules. There is no real AI, backend, database, authentication, file upload, or document processing.

## Features

- **Student chatbot:** Suggested questions, text input, Enter-to-send, basic validation, simulated response delay, predefined answers, unknown-answer fallback, clear chat, and source-details modal.
- **Admin dashboard:** Sample metric cards, recent sample queries, and quick navigation.
- **Knowledge base:** Sample documents, source detail modal, filename/category search, and a file picker that only reports the selected filename.
- **Query review:** Filter sample queries by answered/unanswered status, inspect question details and sources, and view an illustrative answer-coverage chart.
- Responsive desktop sidebar and mobile navigation.
- Keyboard-visible focus states, dialog keyboard handling, labels, empty states, and reduced-motion support.

## Run locally

No package installation or build step is required.

### Option 1: Open directly

1. Extract/open this folder.
2. Double-click `index.html` to open it in a modern browser.

### Option 2: Run a local static server

If Python is installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Files

```text
answerdesk-ai/
├── index.html   # Screen markup and accessible controls
├── styles.css   # Design system, layout, and responsive styles
├── app.js       # Demo dataset, interactions, filtering, navigation
└── README.md    # Setup and limitations
```

## Demo navigation

- **Student chatbot:** Ask about course options, sample fees, schedules, eligibility, admissions, or type an unsupported question to see the fallback.
- **View source:** Opens a modal with the associated sample document and section.
- **Dashboard:** Shows illustrative totals and recent sample queries.
- **Knowledge base:** Search documents; select a file to see the filename-only demo interaction.
- **Query review:** Filter the sample question list and select a question to inspect its details.

## Limitations

- The assistant does not use an AI model. It matches a limited set of question patterns to canned responses.
- Answers, documents, status records, and metrics are fictional and are not connected to an institute.
- All dashboard counts and query-review filters are calculated from the same local sample dataset.
- File selection does not upload, read, or save file contents.
- There is no backend, database, real authentication, persistent chat history, or real-time analytics.
- Google Fonts are imported from an external URL for typography; system fallbacks are provided. The app's functionality does not depend on that service.
- This prototype has not been audited for production accessibility or security and should not be used with private student information.

## Acceptance checklist

- [ ] Test each navigation item and browser hash link.
- [ ] Ask each supported sample question and check its answer/source.
- [ ] Ask an unsupported question and verify the fallback.
- [ ] Try submitting an empty question.
- [ ] Open and close source details using the close button, backdrop, and Escape.
- [ ] Search for a known document and for a term with no matches.
- [ ] Select a file and confirm the UI does not claim it was uploaded.
- [ ] Filter query review by answered and unanswered; select a query.
- [ ] Verify the mobile menu and narrow layouts.
- [ ] Check keyboard-only operation and visible focus.
