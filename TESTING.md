# Testing notes
- JavaScript syntax and simulated DOM/storage checks: run `node test-logic.cjs`.
- Manual Chrome screenshots supplied by the portfolio owner show the portfolio navigation, Expense Tracker sample balances and Student Manager demo counts.
- Full interactive browser regression suite not yet verified. The separate `test.cjs` requires Playwright, Chromium at /usr/bin/chromium, and a test server on port 8765.
- Mobile responsiveness, all editing/deletion flows and browser persistence should be checked before claiming full UI validation.
