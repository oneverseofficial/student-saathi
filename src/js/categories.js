export const CATEGORIES = Object.freeze([
  {
    id: "bsn",
    name: "BSN Nursing",
    icon: "✚",
    tone: "blue",
    description: "Build your foundation for a future in nursing and patient care.",
    subjects: ["Biology", "Chemistry", "Physics", "English", "General Knowledge"],
    popularity: "A caring career starts here",
  },
  {
    id: "pst",
    name: "PST",
    icon: "✎",
    tone: "rose",
    description: "Prepare for Primary School Teacher recruitment with confidence.",
    subjects: ["English", "Mathematics", "General Science", "Social Studies", "Teaching Skills"],
    popularity: "Find your teaching path",
  },
  {
    id: "jest",
    name: "JEST",
    icon: "▤",
    tone: "amber",
    description: "Get ready for the Junior Elementary School Teacher test.",
    subjects: ["English", "Mathematics", "General Science", "Computer", "Pedagogy"],
    popularity: "Practice with purpose",
  },
  {
    id: "llb",
    name: "LLB",
    icon: "⚖",
    tone: "purple",
    description: "Start exploring law, legal reasoning, and the LAT entry test.",
    subjects: ["English", "General Knowledge", "Pakistan Studies", "Islamic Studies", "Essay Writing"],
    popularity: "Take your first step in law",
  },
  {
    id: "nts",
    name: "NTS",
    icon: "◎",
    tone: "cyan",
    description: "Sharpen the core skills used across a range of NTS tests.",
    subjects: ["Verbal Reasoning", "Quantitative Reasoning", "Analytical Reasoning", "General Knowledge", "English"],
    popularity: "Build your test-day confidence",
  },
  {
    id: "government",
    name: "Government Jobs",
    icon: "▥",
    tone: "green",
    description: "Prepare for public service tests with a focused study outline.",
    subjects: ["Pakistan Studies", "Current Affairs", "General Knowledge", "English", "Everyday Science"],
    popularity: "Prepare for public service",
  },
]);

export function renderCategoryCard(category, isEnrolled) {
  const stateLabel = isEnrolled ? "Unlocked" : "Locked";
  const actionLabel = isEnrolled ? "Open course" : "Enroll";
  const iconLabel = isEnrolled ? "✓" : "⌑";

  return `
    <article class="course-card">
      <div class="course-card-top">
        <span class="course-icon course-icon-${category.tone}" aria-hidden="true">${category.icon}</span>
        <span class="course-lock${isEnrolled ? " is-unlocked" : ""}"><span aria-hidden="true">${iconLabel}</span>${stateLabel}</span>
      </div>
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <div class="course-card-bottom">
        <span class="course-subject-count">${category.subjects.length} subjects</span>
        <button class="course-action" type="button" data-course-action="${category.id}" aria-label="${actionLabel}: ${category.name}">
          ${actionLabel} <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>`;
}

export function renderPopularCard(category, isEnrolled) {
  const actionLabel = isEnrolled ? "Open course" : "Explore";
  return `
    <article class="popular-card">
      <div class="popular-card-top">
        <span class="course-icon course-icon-${category.tone}" aria-hidden="true">${category.icon}</span>
        <span class="course-lock${isEnrolled ? " is-unlocked" : ""}">${isEnrolled ? "Unlocked" : "Course outline"}</span>
      </div>
      <h3>${category.name}</h3>
      <p>${category.popularity}. ${category.subjects.length} core subjects to explore.</p>
      <button class="course-action" type="button" data-course-action="${category.id}" aria-label="${actionLabel}: ${category.name}">
        ${actionLabel} <span aria-hidden="true">→</span>
      </button>
    </article>`;
}
