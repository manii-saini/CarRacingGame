const jobs = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    company: "BrightLayer",
    logo: "BL",
    location: "Remote",
    category: "Engineering",
    type: "Full-time",
    workplace: "Remote",
    level: "Mid",
    salaryMin: 95,
    salaryMax: 130,
    postedDays: 1,
    tags: ["React", "TypeScript", "Design systems"],
    description:
      "Build polished interfaces for hiring teams, with a focus on reusable components and fast workflows.",
    bullets: [
      "Own frontend features from prototype to production.",
      "Partner with product and design on accessible UI patterns.",
      "Improve performance across dashboard-heavy screens."
    ]
  },
  {
    id: "product-designer",
    title: "Product Designer",
    company: "Northstar Labs",
    logo: "NL",
    location: "Bengaluru",
    category: "Design",
    type: "Full-time",
    workplace: "Hybrid",
    level: "Senior",
    salaryMin: 105,
    salaryMax: 145,
    postedDays: 3,
    tags: ["UX", "Research", "Figma"],
    description:
      "Shape product experiences for teams that manage complex customer operations at scale.",
    bullets: [
      "Lead discovery, flows, wireframes, and high-fidelity prototypes.",
      "Run research sessions and turn findings into product decisions.",
      "Maintain a practical, scalable design language."
    ]
  },
  {
    id: "growth-marketer",
    title: "Growth Marketing Manager",
    company: "LaunchHive",
    logo: "LH",
    location: "Mumbai",
    category: "Marketing",
    type: "Full-time",
    workplace: "On-site",
    level: "Mid",
    salaryMin: 75,
    salaryMax: 112,
    postedDays: 5,
    tags: ["SEO", "Campaigns", "Analytics"],
    description:
      "Plan and measure campaigns across search, email, and partner channels for a growing SaaS brand.",
    bullets: [
      "Create weekly campaign experiments and reporting.",
      "Coordinate launch assets with content and sales teams.",
      "Track pipeline influence and conversion trends."
    ]
  },
  {
    id: "sales-development",
    title: "Sales Development Representative",
    company: "CloudMint",
    logo: "CM",
    location: "Delhi",
    category: "Sales",
    type: "Full-time",
    workplace: "Hybrid",
    level: "Entry",
    salaryMin: 55,
    salaryMax: 80,
    postedDays: 2,
    tags: ["B2B", "CRM", "Outbound"],
    description:
      "Create qualified opportunities by researching accounts and starting useful conversations.",
    bullets: [
      "Build target account lists and write personal outreach.",
      "Book meetings for account executives.",
      "Keep CRM data clean and current."
    ]
  },
  {
    id: "finance-analyst",
    title: "Finance Analyst",
    company: "LedgerWorks",
    logo: "LW",
    location: "Pune",
    category: "Finance",
    type: "Contract",
    workplace: "Remote",
    level: "Mid",
    salaryMin: 70,
    salaryMax: 98,
    postedDays: 7,
    tags: ["Forecasting", "Excel", "Reporting"],
    description:
      "Support monthly forecasts, business reviews, and practical financial models for operating teams.",
    bullets: [
      "Prepare budget variance reports and dashboards.",
      "Partner with department leads on forecast updates.",
      "Improve templates used for recurring analysis."
    ]
  },
  {
    id: "operations-coordinator",
    title: "Operations Coordinator",
    company: "ParcelPilot",
    logo: "PP",
    location: "Hyderabad",
    category: "Operations",
    type: "Part-time",
    workplace: "On-site",
    level: "Entry",
    salaryMin: 50,
    salaryMax: 66,
    postedDays: 4,
    tags: ["Logistics", "Scheduling", "Vendors"],
    description:
      "Keep field operations running smoothly by coordinating schedules, vendor updates, and issue logs.",
    bullets: [
      "Monitor daily delivery exceptions and follow-ups.",
      "Update shift rosters and operating trackers.",
      "Share clear status notes with city managers."
    ]
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    company: "DataHarbor",
    logo: "DH",
    location: "Chennai",
    category: "Engineering",
    type: "Full-time",
    workplace: "Hybrid",
    level: "Senior",
    salaryMin: 120,
    salaryMax: 175,
    postedDays: 1,
    tags: ["Node.js", "APIs", "PostgreSQL"],
    description:
      "Design reliable APIs and data services powering candidate matching and employer workflows.",
    bullets: [
      "Build and document services used by frontend and partner teams.",
      "Tune database queries and improve service observability.",
      "Review architecture decisions with engineering leads."
    ]
  },
  {
    id: "customer-success",
    title: "Customer Success Specialist",
    company: "CareCrew",
    logo: "CC",
    location: "Remote",
    category: "Operations",
    type: "Full-time",
    workplace: "Remote",
    level: "Entry",
    salaryMin: 58,
    salaryMax: 76,
    postedDays: 6,
    tags: ["Onboarding", "Support", "Retention"],
    description:
      "Help customers adopt the platform, answer product questions, and surface useful feedback.",
    bullets: [
      "Guide new accounts through onboarding milestones.",
      "Resolve support conversations with clear written updates.",
      "Identify accounts that need extra attention."
    ]
  }
];

const elements = {
  searchForm: document.querySelector("#searchForm"),
  keywordInput: document.querySelector("#keywordInput"),
  locationInput: document.querySelector("#locationInput"),
  categorySelect: document.querySelector("#categorySelect"),
  salaryRange: document.querySelector("#salaryRange"),
  salaryOutput: document.querySelector("#salaryOutput"),
  sortSelect: document.querySelector("#sortSelect"),
  resultCount: document.querySelector("#resultCount"),
  jobList: document.querySelector("#jobList"),
  jobDetails: document.querySelector("#jobDetails"),
  activeFilters: document.querySelector("#activeFilters"),
  clearFilters: document.querySelector("#clearFilters"),
  savedCount: document.querySelector("#savedCount"),
  savedShortcut: document.querySelector("#savedShortcut"),
  totalJobsMetric: document.querySelector("#totalJobsMetric"),
  remoteJobsMetric: document.querySelector("#remoteJobsMetric"),
  avgSalaryMetric: document.querySelector("#avgSalaryMetric"),
  applyDialog: document.querySelector("#applyDialog"),
  applyForm: document.querySelector("#applyForm"),
  applyTitle: document.querySelector("#applyTitle"),
  postDialog: document.querySelector("#postDialog"),
  postJobButton: document.querySelector("#postJobButton"),
  toast: document.querySelector("#toast")
};

const state = {
  selectedId: jobs[0].id,
  savedOnly: false,
  saved: new Set(JSON.parse(localStorage.getItem("savedJobs") || "[]"))
};

function money(value) {
  return `$${value}k`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return replacements[char];
  });
}

function getCheckedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function getFilters() {
  return {
    keyword: elements.keywordInput.value.trim().toLowerCase(),
    location: elements.locationInput.value.trim().toLowerCase(),
    category: elements.categorySelect.value,
    minSalary: Number(elements.salaryRange.value),
    types: getCheckedValues("type"),
    workplaces: getCheckedValues("workplace"),
    levels: getCheckedValues("level"),
    sort: elements.sortSelect.value
  };
}

function jobMatches(job, filters) {
  const keywordText = [job.title, job.company, job.category, job.tags.join(" "), job.description]
    .join(" ")
    .toLowerCase();
  const locationText = [job.location, job.workplace].join(" ").toLowerCase();

  return (
    (!filters.keyword || keywordText.includes(filters.keyword)) &&
    (!filters.location || locationText.includes(filters.location)) &&
    (filters.category === "all" || job.category === filters.category) &&
    job.salaryMax >= filters.minSalary &&
    (!filters.types.length || filters.types.includes(job.type)) &&
    (!filters.workplaces.length || filters.workplaces.includes(job.workplace)) &&
    (!filters.levels.length || filters.levels.includes(job.level))
  );
}

function sortJobs(list, sort) {
  const sorted = [...list];

  if (sort === "salary") {
    sorted.sort((a, b) => b.salaryMax - a.salaryMax);
  }

  if (sort === "newest") {
    sorted.sort((a, b) => a.postedDays - b.postedDays);
  }

  return sorted;
}

function getFilteredJobs() {
  const filters = getFilters();
  return sortJobs(
    jobs.filter((job) => (!state.savedOnly || state.saved.has(job.id)) && jobMatches(job, filters)),
    filters.sort
  );
}

function renderMetrics() {
  const remoteJobs = jobs.filter((job) => job.workplace === "Remote").length;
  const avgSalary = Math.round(jobs.reduce((sum, job) => sum + (job.salaryMin + job.salaryMax) / 2, 0) / jobs.length);

  elements.totalJobsMetric.textContent = jobs.length;
  elements.remoteJobsMetric.textContent = remoteJobs;
  elements.avgSalaryMetric.textContent = money(avgSalary);
}

function renderActiveFilters(filters) {
  const chips = [];

  if (state.savedOnly) chips.push("Saved jobs");
  if (filters.keyword) chips.push(`Keyword: ${elements.keywordInput.value.trim()}`);
  if (filters.location) chips.push(`Location: ${elements.locationInput.value.trim()}`);
  if (filters.category !== "all") chips.push(filters.category);
  if (filters.minSalary > 50) chips.push(`${money(filters.minSalary)}+`);
  chips.push(...filters.types, ...filters.workplaces, ...filters.levels);

  elements.activeFilters.innerHTML = chips
    .map((chip) => `<span class="filter-chip">${escapeHtml(chip)}</span>`)
    .join("");
}

function renderJobs() {
  const filters = getFilters();
  const visibleJobs = getFilteredJobs();

  if (!visibleJobs.some((job) => job.id === state.selectedId)) {
    state.selectedId = visibleJobs[0]?.id || null;
  }

  elements.salaryOutput.textContent = `${money(filters.minSalary)}+`;
  elements.resultCount.textContent = `${visibleJobs.length} ${visibleJobs.length === 1 ? "job" : "jobs"} found`;
  renderActiveFilters(filters);

  if (!visibleJobs.length) {
    elements.jobList.innerHTML = `
      <div class="empty-state">
        <p>No jobs match these filters.</p>
      </div>
    `;
    renderDetails(null);
    return;
  }

  elements.jobList.innerHTML = visibleJobs
    .map((job) => {
      const isSaved = state.saved.has(job.id);
      const isActive = job.id === state.selectedId;

      return `
        <article class="job-card ${isActive ? "active" : ""}" data-job-id="${job.id}" tabindex="0">
          <div class="company-logo">${job.logo}</div>
          <div class="job-main">
            <h3>${job.title}</h3>
            <div class="job-meta">
              <span>${job.company}</span>
              <span>${job.location}</span>
              <span>${job.type}</span>
              <span>${job.level}</span>
            </div>
            <div class="job-tags">
              ${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
            <div class="card-footer">
              <span class="salary">${money(job.salaryMin)} - ${money(job.salaryMax)}</span>
              <button class="save-button ${isSaved ? "saved" : ""}" type="button" data-save-id="${job.id}">
                ${isSaved ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  renderDetails(jobs.find((job) => job.id === state.selectedId));
}

function renderDetails(job) {
  if (!job) {
    elements.jobDetails.innerHTML = `
      <div class="detail-empty">
        <p>Select a job to view details.</p>
      </div>
    `;
    return;
  }

  const isSaved = state.saved.has(job.id);

  elements.jobDetails.innerHTML = `
    <div class="detail-company">
      <div class="company-logo">${job.logo}</div>
      <div>
        <h2>${job.title}</h2>
        <p>${job.company}</p>
      </div>
    </div>

    <div class="detail-meta">
      <span>${job.location}</span>
      <span>${job.workplace}</span>
      <span>${job.type}</span>
      <span>${job.level}</span>
      <span>Posted ${job.postedDays}d ago</span>
    </div>

    <div class="detail-tags">
      ${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>

    <div class="detail-section">
      <h3>Salary</h3>
      <p class="salary">${money(job.salaryMin)} - ${money(job.salaryMax)}</p>
    </div>

    <div class="detail-section">
      <h3>About the role</h3>
      <p>${job.description}</p>
    </div>

    <div class="detail-section">
      <h3>What you will do</h3>
      <ul>
        ${job.bullets.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-actions">
      <button class="primary-button" type="button" data-apply-id="${job.id}">Apply now</button>
      <button class="save-button ${isSaved ? "saved" : ""}" type="button" data-save-id="${job.id}">
        ${isSaved ? "Saved" : "Save"}
      </button>
    </div>
  `;
}

function renderSavedCount() {
  elements.savedCount.textContent = state.saved.size;
  localStorage.setItem("savedJobs", JSON.stringify([...state.saved]));
}

function toggleSave(jobId) {
  if (state.saved.has(jobId)) {
    state.saved.delete(jobId);
    showToast("Removed from saved jobs.");
  } else {
    state.saved.add(jobId);
    showToast("Saved job.");
  }

  renderSavedCount();
  renderJobs();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2200);
}

function resetFilterControls() {
  elements.keywordInput.value = "";
  elements.locationInput.value = "";
  elements.categorySelect.value = "all";
  elements.salaryRange.value = "70";
  elements.sortSelect.value = "match";
  document.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.checked = false;
  });
}

function clearFilters() {
  state.savedOnly = false;
  resetFilterControls();
  renderJobs();
}

function openApplyDialog(jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job) return;

  elements.applyTitle.textContent = `Apply for ${job.title}`;
  elements.applyForm.dataset.jobId = job.id;
  elements.applyDialog.showModal();
}

function showSavedJobs() {
  if (!state.saved.size) {
    showToast("No saved jobs yet.");
    return;
  }

  resetFilterControls();
  state.savedOnly = true;
  const firstSaved = jobs.find((job) => state.saved.has(job.id));
  state.selectedId = firstSaved.id;
  elements.jobList.scrollIntoView({ behavior: "smooth", block: "start" });
  renderJobs();
  showToast(`Showing ${state.saved.size} saved ${state.saved.size === 1 ? "job" : "jobs"}.`);
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderJobs();
});

[elements.keywordInput, elements.locationInput, elements.categorySelect, elements.salaryRange, elements.sortSelect].forEach(
  (control) => {
    control.addEventListener("input", renderJobs);
    control.addEventListener("change", renderJobs);
  }
);

document.querySelectorAll('input[type="checkbox"]').forEach((input) => {
  input.addEventListener("change", renderJobs);
});

elements.clearFilters.addEventListener("click", clearFilters);
elements.savedShortcut.addEventListener("click", showSavedJobs);
elements.postJobButton.addEventListener("click", () => elements.postDialog.showModal());

document.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save-id]");
  const applyButton = event.target.closest("[data-apply-id]");
  const jobCard = event.target.closest("[data-job-id]");

  if (saveButton) {
    event.stopPropagation();
    toggleSave(saveButton.dataset.saveId);
    return;
  }

  if (applyButton) {
    openApplyDialog(applyButton.dataset.applyId);
    return;
  }

  if (jobCard) {
    state.selectedId = jobCard.dataset.jobId;
    renderJobs();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const jobCard = event.target.closest("[data-job-id]");
  if (!jobCard) return;
  state.selectedId = jobCard.dataset.jobId;
  renderJobs();
});

elements.applyForm.addEventListener("submit", (event) => {
  if (event.submitter?.value !== "submit") return;
  const job = jobs.find((item) => item.id === elements.applyForm.dataset.jobId);
  window.setTimeout(() => {
    elements.applyForm.reset();
    showToast(`Application sent to ${job.company}.`);
  }, 0);
});

renderMetrics();
renderSavedCount();
renderJobs();
