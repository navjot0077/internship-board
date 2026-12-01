const SEED_DATA = {
  internships: [
    {
      id: "INT-101",
      title: "Frontend Intern",
      domain: "Full Stack Development",
      mode: "Remote",
      location: "India",
      skills: ["HTML", "CSS", "JavaScript"],
      openings: 3
    },
    {
      id: "INT-102",
      title: "API Engineering Intern",
      domain: "Full Stack Development",
      mode: "Hybrid",
      location: "Pune",
      skills: ["Node.js", "SQL", "Testing"],
      openings: 2
    },
    {
      id: "INT-103",
      title: "UI/UX Intern",
      domain: "UI/UX",
      mode: "Remote",
      location: "India",
      skills: ["Figma", "Research", "Accessibility"],
      openings: 1
    },
    {
      id: "INT-104",
      title: "Data Analyst Intern",
      domain: "Data Analytics",
      mode: "On-site",
      location: "Bengaluru",
      skills: ["Excel", "SQL", "Data visualisation"],
      openings: 2
    },
    {
      id: "INT-105",
      title: "Security Operations Intern",
      domain: "Cyber Security",
      mode: "Remote",
      location: "India",
      skills: ["Linux", "Logs", "Networking"],
      openings: 1
    }
  ]
};

const gridEl = document.getElementById("internship-grid");
const searchInput = document.getElementById("search-input");
const domainSelect = document.getElementById("domain-select");
const resetBtn = document.getElementById("reset-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const retryBtn = document.getElementById("retry-btn");
const emptyStateEl = document.getElementById("empty-state");
const errorStateEl = document.getElementById("error-state");
const errorMessageEl = document.getElementById("error-message");
const resultsCountEl = document.getElementById("results-count");

let allInternships = [];

function loadInternships() {
  errorStateEl.hidden = true;
  try {
    if (!SEED_DATA || !Array.isArray(SEED_DATA.internships)) {
      throw new Error("Internship records could not be read properly.");
    }
    allInternships = SEED_DATA.internships;
    applyFilters();
  } catch (err) {
    gridEl.innerHTML = "";
    emptyStateEl.hidden = true;
    resultsCountEl.textContent = "";
    errorMessageEl.textContent = err.message || "Something went wrong.";
    errorStateEl.hidden = false;
  }
}

function renderCards(items) {
  gridEl.innerHTML = "";

  if (items.length === 0) {
    emptyStateEl.hidden = false;
    resultsCountEl.textContent = "Showing 0 internships";
    return;
  }

  emptyStateEl.hidden = true;
  resultsCountEl.textContent = `Showing ${items.length} internship${items.length === 1 ? "" : "s"}`;

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "card";

    const skillsHTML = item.skills
      .map((skill) => `<li class="skill-pill">${escapeHTML(skill)}</li>`)
      .join("");

    li.innerHTML = `
      <div>
        <div class="card-top-row">
          <span class="badge">${escapeHTML(item.domain)}</span>
          <span class="id-tag">${escapeHTML(item.id)}</span>
        </div>
        <h3>${escapeHTML(item.title)}</h3>
        <p class="meta-text">${escapeHTML(item.mode)} • ${escapeHTML(item.location)}</p>
        <ul class="skills-list" aria-label="Required skills">
          ${skillsHTML}
        </ul>
      </div>
      <div class="card-footer">
        <span class="openings-text">${item.openings} opening${item.openings === 1 ? "" : "s"}</span>
        <a class="apply-btn" href="#apply-${escapeHTML(item.id)}" aria-label="Apply for ${escapeHTML(item.title)}">
          Apply
        </a>
      </div>
    `;

    fragment.appendChild(li);
  });

  gridEl.appendChild(fragment);
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDomain = domainSelect.value;

  const filtered = allInternships.filter((item) => {
    const matchesDomain = selectedDomain === "all" || item.domain === selectedDomain;
    const matchesSkills = item.skills.some((skill) => skill.toLowerCase().includes(query));
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.mode.toLowerCase().includes(query) ||
      matchesSkills;

    return matchesDomain && matchesQuery;
  });

  renderCards(filtered);
}

function resetFilters() {
  searchInput.value = "";
  domainSelect.value = "all";
  applyFilters();
  searchInput.focus();
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

searchInput.addEventListener("input", applyFilters);
domainSelect.addEventListener("change", applyFilters);
resetBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);
retryBtn.addEventListener("click", loadInternships);

loadInternships();