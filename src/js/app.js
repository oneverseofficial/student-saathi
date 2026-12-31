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
    <p class="outline-note">This is the course subject outline. Lesson notes, practice materials, and test resources are not included in this site yet.</p>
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
    const category = categoryById.get(paymentCategoryId);
    const activated = activateCourse(paymentCategoryId, code);
    if (!activated) {
      errorMessage.textContent = "That code doesn't match this course. Check the code or contact the account holder.";
      input.focus();
      return;
    }
    closeModal();
    renderCourses();
    showToast(`${category.name} is unlocked on this device.`);
  } catch (error) {
    errorMessage.textContent = error.message;
  }
}

async function copyAccountNumber() {
  const accountNumber = document.querySelector("#payment-account-number")?.textContent;
  if (!accountNumber) return;
  try {
    await navigator.clipboard.writeText(accountNumber);
    showToast("Easypaisa account number copied.");
  } catch {
    showToast("Unable to copy automatically. Please select and copy the account number.", true);
  }
}

function activateNavigationLink(link) {
  document.querySelectorAll("[data-nav-link]").forEach((navLink) => {
    navLink.classList.toggle("is-active", navLink === link);
  });
  closeSidebar();
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const courseAction = target.closest("[data-course-action]");
  if (courseAction) {
    try {
      handleCourseAction(courseAction.dataset.courseAction);
    } catch (error) {
      showToast(error.message, true);
    }
    return;
  }

  const sliderButton = target.closest("[data-slider]");
  if (sliderButton) {
    slider.scroll(sliderButton.dataset.slider === "next" ? 1 : -1);
    return;
  }

  if (target.closest("[data-open-payment]")) {
    const category = paymentCategoryId ? categoryById.get(paymentCategoryId) : null;
    openPayment(category);
    return;
  }

  if (target.closest("[data-modal-close]") || target.closest(".modal-close")) {
    closeModal();
    return;
  }

  if (target.closest("[data-copy-payment]")) {
    void copyAccountNumber();
    return;
  }

  const navLink = target.closest("[data-nav-link]");
  if (navLink) {
    activateNavigationLink(navLink);
    return;
  }

  if (target.closest(".mobile-menu-button")) {
    const isOpen = sidebar.classList.toggle("is-open");
    sidebarBackdrop.classList.toggle("is-visible", isOpen);
    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("navigation-open", isOpen);
    return;
  }

  if (target.closest(".sidebar-backdrop")) {
    closeSidebar();
    return;
  }

  if (target === modalBackdrop) closeModal();
});

modal.addEventListener("submit", (event) => {
  if (event.target instanceof HTMLFormElement && event.target.id === "activation-form") {
    handleActivation(event);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeSidebar();
  }

  if (event.key !== "Tab" || modalBackdrop.hidden) return;
  const focusableElements = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]')];
  if (focusableElements.length === 0) return;
  const first = focusableElements[0];
  const last = focusableElements.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const slider = initializeSlider(popularTrack, document.querySelector("#slider-progress-fill"));

const observedSections = ["dashboard", "courses", "entry-tests", "popular", "subscription"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navigationObserver = new IntersectionObserver((entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visibleEntry) return;

    const matchingLink = document.querySelector(`[data-nav-link][href="#${visibleEntry.target.id}"]`);
    if (matchingLink) {
      document.querySelectorAll("[data-nav-link]").forEach((navLink) => {
        navLink.classList.toggle("is-active", navLink === matchingLink);
      });
    }
  }, { rootMargin: "-18% 0px -62% 0px", threshold: [0.05, 0.25, 0.5] });

  observedSections.forEach((section) => navigationObserver.observe(section));
}

try {
  renderCourses();
} catch (error) {
  showToast(error.message, true);
  categoryGrid.innerHTML = '<p class="outline-note">Your saved course access could not be loaded. Please clear this site’s saved data to start again.</p>';
}
