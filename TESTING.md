# Testing notes

## Latest local audit (21 December 2026)

Baseline commit: `a3347d2`.

- JavaScript syntax checks: passed for all three application scripts and the browser-test script.
- Simulated DOM and storage: **16 checks passed** using `node test-logic.cjs`.
- Manual Chrome screenshots supplied earlier show the portfolio navigation, Expense Tracker sample balances and Student Manager demo counts.
- Real-browser suite: attempted, but the audit environment's system Chromium executable was missing. Browser regression results remain **unverified**; the failure was during launch, before application interaction.

## Repeat the checks

With Node.js installed, run from the repository root:

```sh
node test-logic.cjs
```

The Portfolio checks GitHub Actions workflow runs JavaScript syntax and simulated DOM/storage checks on pushes and pull requests. It does not claim to test the real browser.

### Optional real-browser suite

Install Playwright locally (not required to use the apps):

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
```

In one terminal, start a server:

```sh
python -m http.server 8765
```

In another terminal, run:

```sh
node test.cjs
```

The test uses Playwright's installed browser by default. Set `CHROMIUM_PATH` to a working custom Chromium executable if required. Test screenshots are written outside the repo. Check mobile responsiveness, editing/deletion flows, CSV download and persistence before claiming full UI validation.

## Interview practice

- Explain how HTML form fields are read and validated in JavaScript.
- Show where `localStorage` saves records and explain its limitations.
- Demonstrate adding, editing, deleting and filtering records yourself.
- Explain why the expense tracker stores money as integer paise before calculating totals.
- Explain how Student Manager rejects duplicate roll numbers.
- Independently add a small feature, test it and describe what you learned.
