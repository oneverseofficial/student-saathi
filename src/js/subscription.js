import { PAYMENT_CONFIG } from "./config.js";

export function renderPaymentModal(category) {
  const courseLabel = category
    ? `${category.name} course access`
    : "One course of your choice";
  const courseDescription = category
    ? `Send Rs. ${PAYMENT_CONFIG.amount} through Easypaisa. After the payment is manually confirmed, enter the activation code provided for ${category.name} below.`
    : "Send Rs. 299 through Easypaisa for one course. After your payment is manually confirmed, enter the activation code provided for that course.";

  return `
    <span class="modal-kicker"><span class="eyebrow-dot"></span> COURSE ENROLLMENT</span>
    <h2 class="modal-title" id="modal-title">Payment &amp; activation</h2>
    <p class="modal-description">${courseDescription}</p>
    <div class="payment-summary">
      <span class="payment-summary-label">${courseLabel}</span>
      <strong class="payment-summary-price"><small>${PAYMENT_CONFIG.currency}</small> ${PAYMENT_CONFIG.amount}</strong>
    </div>
    <div class="payment-details">
      <div class="payment-detail"><span class="payment-detail-label">Payment method</span><strong class="payment-detail-value">Easypaisa</strong></div>
      <div class="payment-detail">
        <span class="payment-detail-label">Account number</span>
        <strong class="payment-detail-value" id="payment-account-number">${PAYMENT_CONFIG.accountNumber}</strong>
        <button class="copy-button" type="button" data-copy-payment="account">Copy number</button>
      </div>
      <div class="payment-detail"><span class="payment-detail-label">Account holder</span><strong class="payment-detail-value">${PAYMENT_CONFIG.accountName}</strong></div>
    </div>
    <ol class="payment-steps">
      <li>Open Easypaisa and send Rs. ${PAYMENT_CONFIG.amount} to the account shown above.</li>
      <li>Contact the account holder with your transaction receipt and the course you chose.</li>
      <li>After manual confirmation, enter the activation code you receive below.</li>
    </ol>
    <p class="manual-note">Payments are not verified by this website. An activation code is issued only after a person confirms your payment.</p>
    <a class="button button-primary payment-open-link" href="${PAYMENT_CONFIG.paymentUrl}" target="_blank" rel="noopener noreferrer">
      Open Easypaisa <span aria-hidden="true">↗</span>
    </a>
    <div class="modal-separator">Already have your code?</div>
    <form id="activation-form" novalidate>
      <label class="activation-label" for="activation-code">Course activation code</label>
      <div class="activation-row">
        <input class="activation-input" id="activation-code" name="activationCode" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter the code for ${category ? category.name : "your chosen course"}" required />
        <button class="button button-primary" type="submit">Activate</button>
      </div>
      <p class="activation-error" id="activation-error" aria-live="polite"></p>
      <p class="modal-footnote">${category ? `This code unlocks ${category.name} only. Other course categories require their own activation codes.` : "Select a course on the dashboard before activating its course-specific code."}</p>
    </form>`;
}
