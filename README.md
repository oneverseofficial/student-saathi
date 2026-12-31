# Student Saathi

A responsive, static educational course dashboard for BSN Nursing, PST, JEST, LLB, NTS, and Government Jobs preparation. It requires no build step, account, or email address.

## Run locally

From the project root, start the preview server:

```sh
npm run dev
```

Open `http://localhost:8000`. The project has no runtime dependencies or build step. Alternatively, start the built-in Python server with `python3 -m http.server 8000`. ES modules need an HTTP server; opening `index.html` directly as a `file://` URL is not supported.

## Configure before publishing

Edit `src/js/config.js`:

- Set `PAYMENT_CONFIG.accountNumber` and `PAYMENT_CONFIG.accountName` to the Easypaisa payment details you control.
- Replace every sample value in `ACTIVATION_CODES` with a distinct code for its corresponding category, and issue codes only after manually confirming payment.
- Update `PAYMENT_CONFIG.paymentUrl` if you use a different official Easypaisa payment destination.

Course activation is stored in the browser's local storage and does not require an email or login. Clearing browser storage, switching devices, or using a private browsing session will remove the saved activation.

**Static-site limitation:** activation codes are part of the downloaded JavaScript and can be inspected or bypassed. Local storage is also controlled by the visitor. This client-side implementation is appropriate for a prototype or low-stakes manual workflow, not secure paid-content enforcement. To protect paid materials, validate per-course codes and payment on a trusted backend, and serve protected course content from that backend. The site never claims to verify Easypaisa payments automatically; an administrator must confirm the payment and provide the code.

Course pages currently provide a subject outline, not lessons, notes, or test materials. Only publish course materials once you have added the actual content and an appropriate access-control system.
