import { CATEGORIES, renderCategoryCard, renderPopularCard } from "./categories.js";
import { activateCourse, getEnrolledCategories } from "./enrollment.js";
import { renderPaymentModal } from "./subscription.js";
import { initializeSlider } from "./slider.js";

const categoryById = new Map(CATEGORIES.map((category) => [category.id, category]));
const categoryGrid = document.querySelector("#category-grid");
const popularTrack = document.querySelector("#popular-track");
const modalBackdrop = document.querySelector("#modal-backdrop");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modal-content");
const toastRegion = document.querySelector("#toast-region");
const sidebar = document.querySelector("#sidebar");
const sidebarBackdrop = document.querySelector(".sidebar-backdrop");
const mobileMenuButton = document.querySelector(".mobile-menu-button");

let paymentCategoryId = null;
let lastFocusedElement = null;
let toastTimer;

function showToast(message, isError = false) {
  window.clearTimeout(toastTimer);
  toastRegion.replaceChildren();
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " is-error" : ""}`;
  toast.textContent = message;
  toastRegion.append(toast);
  toastTimer = window.setTimeout(() => toast.remove(), 3600);
}

function renderCourses() {
  const enrolled = new Set(getEnrolledCategories());
  categoryGrid.innerHTML = CATEGORIES.map((category) => renderCategoryCard(category, enrolled.has(category.id))).join("");
  popularTrack.innerHTML = CATEGORIES.slice(0, 4).map((category) => renderPopularCard(category, enrolled.has(category.id))).join("");
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  sidebarBackdrop.classList.remove("is-visible");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("navigation-open");
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  paymentCategoryId = null;
  lastFocusedElement?.focus();
}

function openModal(content, categoryId = null) {
  if (modalBackdrop.hidden) lastFocusedElement = document.activeElement;
  paymentCategoryId = categoryId;
  modalContent.innerHTML = content;
  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  modal.focus();
  const firstInput = modal.querySelector("input");
  if (firstInput) firstInput.focus();
}

function openPayment(category = null) {
  openModal(renderPaymentModal(category), category?.id ?? null);
}

function renderNotes(category) {
  if (category.id !== "bsn") {
    return `<p class="outline-note">High level notes for ${category.name} are coming soon.</p>`;
  }
  return `
  <div style="text-align:left;line-height:1.7">
    <h3 style="background:#2563eb;color:#fff;padding:10px 14px;border-radius:10px">🧬 BSN Biology: Chapter 1, The Cell</h3>
    <h4 style="color:#2563eb;border-bottom:3px solid #2563eb;padding-bottom:4px">🔵 Definition</h4>
    <p>Cell is the <mark><b>smallest structural and functional unit</b></mark> of life. All living organisms are made of cells.</p>
    <h4 style="color:#16a34a;border-bottom:3px solid #16a34a;padding-bottom:4px">🟢 Types of Cells</h4>
    <p><b>Prokaryotic:</b> No true nucleus. Example: <b>Bacteria</b><br>
    <b>Eukaryotic:</b> True nucleus present. Example: <b>Human cell</b></p>
    <h4 style="color:#9333ea;border-bottom:3px solid #9333ea;padding-bottom:4px">🟣 Important Organelles</h4>
    <ul>
      <li><b>Mitochondria:</b> Powerhouse of cell, <mark>ATP</mark> banata hai</li>
      <li><b>Ribosome:</b> Protein synthesis ki jagah</li>
      <li><b>Golgi apparatus:</b> Packaging aur transport</li>
      <li><b>Lysosome:</b> Suicide bag, digestion karta hai</li>
      <li><b>Nucleus:</b> Control center, DNA rakhta hai</li>
      <li><b>Cell membrane:</b> Selectively permeable, andar bahar control karti hai</li>
    </ul>
    <h4 style="color:#dc2626;border-bottom:3px solid #dc2626;padding-bottom:4px">🔴 Exam Point</h4>
    <p style="background:#fef2f2;border-left:5px solid #dc2626;padding:10px 14px;border-radius:8px"><b>Most important:</b> Mitochondria ko powerhouse is liye kehte hain kyunke yahan <b>ATP</b> banta hai. Ye MCQ har test mein ata hai.</p>
    <h4 style="color:#d97706;border-bottom:3px solid #d97706;padding-bottom:4px">🟡 Practice MCQs</h4>
    <p><b>Q1.</b> Powerhouse of the cell is?<br>A) Nucleus &nbsp; B) Ribosome &nbsp; C) Mitochondria &nbsp; D) Lysosome<br><b style="color:#16a34a">Answer: C</b></p>
    <p><b>Q2.</b> Protein synthesis kahan hoti hai?<br>A) Golgi &nbsp; B) Ribosome &nbsp; C) Lysosome &nbsp; D) Vacuole<br><b style="color:#16a34a">Answer: B</b></p>
    <p><b>Q3.</b> Suicide bag kis ko kehte hain?<br>A) Nucleus &nbsp; B) Mitochondria &nbsp; C) Lysosome &nbsp; D) Ribosome<br><b style="color:#16a34a">Answer: C</b></p>
  </div>`;
}

function openCourse(category) {
  const subjectRows = category.subjects
    .map((subject, index) => `<li class="subject-item"><span class="subject-number">${String(index + 1).padStart(2, "0")}</span><span>${subject}</span></li>`)
    .join("");
  openModal(`
    <span class="modal-kicker"><span class="eyebrow-dot"></span> YOUR LEARNING PATH</span>
    <h2 class="modal-title" id="modal-title">${category.name}</h2>
    <p class="modal-description">${category.description}</p>
    <h3 class="activation-label">Course subject outline</h3>
    <ol class="subject-list">${subjectRows}</ol>
    ${renderNotes(category)}
    <div class="modal-actions"><button class="button button-primary" type="button" data-open-payment>Payment details <span aria-hidden="true">→</span></button><button class="button button-secondary" type="button" data-modal-close>Back to courses</button></div>`, category.id);
}

function handleCourseAction(categoryId) {
  const category = categoryById.get(categoryId);
  if (!category) {
    showToast("That course could not be found. Refresh the page and try again.", true);
    return;
  }
  if (getEnrolledCategories().includes(category.id)) {
    openCourse(category);
  } else {
    openPayment(category);
  }
}

function handleActivation(event) {
  event.preventDefault();
  const input = modal.querySelector("#activation-code");
  const errorMessage = modal.querySelector("#activation-error");
  const code = input.value.trim();
  if (!paymentCategoryId) {
    errorMessage.textContent = "Choose a course first, then enter the code issued for that course.";
    return;
  }
  if (!code) {
    errorMessage.textContent = "Enter the activation code you received after your payment was confirmed.";
    input.focus();
    return;
  }
  try {
    const category = categoryById.get(payment
