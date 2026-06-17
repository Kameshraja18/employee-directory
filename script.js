const employees = [
  { name: "Aarav Mehta", designation: "Product Designer", department: "Design", imageUrl: "https://randomuser.me/api/portraits/men/32.jpg", bio: "Designs intuitive product experiences; focuses on wireframing and accessibility.", accent: ["#0f766e", "#14b8a6"] },
  { name: "Diya Sharma", designation: "Frontend Developer", department: "Engineering", imageUrl: "https://randomuser.me/api/portraits/women/44.jpg", bio: "Front-end engineer specialising in performance and responsive UI.", accent: ["#1d4ed8", "#60a5fa"] },
  { name: "Kabir Nair", designation: "Data Analyst", department: "Analytics", imageUrl: "https://randomuser.me/api/portraits/men/65.jpg", bio: "Builds dashboards and uncovers insights from customer data.", accent: ["#7c3aed", "#c084fc"] },
  { name: "Meera Iyer", designation: "HR Manager", department: "Human Resources", imageUrl: "https://randomuser.me/api/portraits/women/68.jpg", bio: "Leads recruiting and employee programs with a people-first mindset.", accent: ["#b45309", "#f59e0b"] },
  { name: "Rohan Verma", designation: "Backend Engineer", department: "Engineering", imageUrl: "https://randomuser.me/api/portraits/men/76.jpg", bio: "Builds scalable backend services and APIs.", accent: ["#14532d", "#4ade80"] },
  { name: "Ananya Rao", designation: "Marketing Specialist", department: "Marketing", imageUrl: "https://randomuser.me/api/portraits/women/12.jpg", bio: "Manages campaigns and content strategy across channels.", accent: ["#be123c", "#fb7185"] },
  { name: "Siddharth Jain", designation: "QA Engineer", department: "Quality Assurance", imageUrl: "https://randomuser.me/api/portraits/men/18.jpg", bio: "Automates tests and maintains product quality.", accent: ["#334155", "#94a3b8"] },
  { name: "Priya Kulkarni", designation: "Operations Lead", department: "Operations", imageUrl: "https://randomuser.me/api/portraits/women/24.jpg", bio: "Ensures smooth day-to-day operations and process improvements.", accent: ["#c2410c", "#fdba74"] },
  { name: "Arjun Bose", designation: "Cloud Architect", department: "Engineering", imageUrl: "https://randomuser.me/api/portraits/men/41.jpg", bio: "Designs cloud infrastructure and deployment patterns.", accent: ["#0f172a", "#38bdf8"] },
  { name: "Nisha Kapoor", designation: "Content Strategist", department: "Marketing", imageUrl: "https://randomuser.me/api/portraits/women/28.jpg", bio: "Crafts content strategies that drive engagement and growth.", accent: ["#9f1239", "#fda4af"] },
  { name: "Vikram Sethi", designation: "Business Analyst", department: "Analytics", imageUrl: "https://randomuser.me/api/portraits/men/54.jpg", bio: "Analyzes business needs and shapes product decisions.", accent: ["#4338ca", "#818cf8"] },
  { name: "Isha Menon", designation: "Recruiter", department: "Human Resources", imageUrl: "https://randomuser.me/api/portraits/women/56.jpg", bio: "Connects talent with teams and manages the interview pipeline.", accent: ["#7c2d12", "#fb923c"] },
  { name: "Rahul Deshmukh", designation: "Sales Executive", department: "Sales", imageUrl: "https://randomuser.me/api/portraits/men/21.jpg", bio: "Drives enterprise sales and maintains client relationships.", accent: ["#166534", "#86efac"] },
  { name: "Sneha Patil", designation: "Support Specialist", department: "Customer Support", imageUrl: "https://randomuser.me/api/portraits/women/39.jpg", bio: "Resolves customer issues and maintains high satisfaction scores.", accent: ["#0e7490", "#67e8f9"] },
  { name: "Tarun Chawla", designation: "Security Engineer", department: "Security", imageUrl: "https://randomuser.me/api/portraits/men/33.jpg", bio: "Responsible for system security and incident response.", accent: ["#1e293b", "#cbd5e1"] },
];

const elements = {
  searchInput: document.getElementById("searchInput"),
  departmentFilter: document.getElementById("departmentFilter"),
  sortSelect: document.getElementById("sortSelect"),
  resetButton: document.getElementById("resetButton"),
  employeeGrid: document.getElementById("employeeGrid"),
  emptyState: document.getElementById("emptyState"),
  resultsMeta: document.getElementById("resultsMeta"),
  totalEmployees: document.getElementById("totalEmployees"),
  visibleEmployees: document.getElementById("visibleEmployees"),
  departmentCount: document.getElementById("departmentCount"),
};

const state = {
  search: "",
  department: "all",
  sort: "default",
};

function createFallbackAvatar(employee) {
  // Local fallback keeps the cards usable even when remote avatar hosts are slow.
  const initials = employee.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [start, end] = employee.accent;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${employee.name}">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${start}" />
          <stop offset="100%" stop-color="${end}" />
        </linearGradient>
      </defs>
      <rect width="320" height="320" rx="36" fill="url(#grad)" />
      <circle cx="236" cy="84" r="68" fill="rgba(255,255,255,0.14)" />
      <circle cx="84" cy="258" r="96" fill="rgba(255,255,255,0.12)" />
      <circle cx="160" cy="126" r="42" fill="#ffffff" fill-opacity="0.92" />
      <path d="M92 250c16-44 47-64 68-64s52 20 68 64" fill="#ffffff" fill-opacity="0.92" />
      <circle cx="145" cy="122" r="4" fill="${start}" />
      <circle cx="175" cy="122" r="4" fill="${start}" />
      <path d="M146 140c8 8 20 8 28 0" stroke="${start}" stroke-width="5" stroke-linecap="round" fill="none" />
      <text x="50%" y="262" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="rgba(255,255,255,0.9)">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getEmployeeImageSource(employee) {
  return employee.imageUrl || createFallbackAvatar(employee);
}

function getDepartments() {
  return [...new Set(employees.map((employee) => employee.department))].sort((a, b) =>
    a.localeCompare(b)
  );
}

function populateDepartmentFilter() {
  const departments = getDepartments();
  elements.departmentFilter.innerHTML = [
    '<option value="all">All Departments</option>',
    ...departments.map(
      (department) => `<option value="${department}">${department}</option>`
    ),
  ].join("");

  elements.departmentCount.textContent = departments.length;
}

function filterEmployees() {
  const searchTerm = state.search.trim().toLowerCase();

  let results = employees.filter((employee) => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm);
    const matchesDepartment =
      state.department === "all" || employee.department === state.department;

    return matchesSearch && matchesDepartment;
  });

  if (state.sort === "name-asc") {
    results = [...results].sort((left, right) => left.name.localeCompare(right.name));
  }

  return results;
}

function createCard(employee) {
  // Cards are created in one place so layout and content stay consistent.
  const card = document.createElement("article");
  card.className = "employee-card";

  const avatar = document.createElement("div");
  avatar.className = "employee-card__avatar";

  const image = document.createElement("img");
  image.src = getEmployeeImageSource(employee);
  image.alt = `${employee.name} profile image`;
  image.loading = "eager";
  image.decoding = "async";
  image.referrerPolicy = "no-referrer";
  // If the remote image never resolves, swap in the generated fallback avatar.
  const fallbackTimer = window.setTimeout(() => {
    if (!image.complete || image.naturalWidth === 0) {
      image.dataset.fallbackApplied = "true";
      image.src = createFallbackAvatar(employee);
    }
  }, 1200);

  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied === "true") {
      return;
    }

    image.dataset.fallbackApplied = "true";
    image.src = createFallbackAvatar(employee);
  });
  image.addEventListener("load", () => {
    window.clearTimeout(fallbackTimer);
  });
  avatar.appendChild(image);

  const content = document.createElement("div");

  const name = document.createElement("h2");
  name.className = "employee-card__name";
  name.textContent = employee.name;

  const designation = document.createElement("p");
  designation.className = "employee-card__designation";
  designation.textContent = employee.designation;

  const department = document.createElement("p");
  department.className = "employee-card__department";
  department.textContent = employee.department;

  const meta = document.createElement("p");
  meta.className = "employee-card__meta";
  meta.textContent = `Works in the ${employee.department} team and contributes as ${employee.designation.toLowerCase()}.`;

  content.append(name, designation, department, meta);
  card.append(avatar, content);

  // make card focusable and interactive
  card.tabIndex = 0;
  card.addEventListener("click", () => openEmployeeModal(employee));
  card.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      openEmployeeModal(employee);
    }
  });

  return card;
}

// Modal element references
const modal = document.getElementById("employeeModal");
const modalAvatar = document.getElementById("modalAvatar");
const modalTitle = document.getElementById("modalTitle");
const modalDesignation = document.getElementById("modalDesignation");
const modalDepartment = document.getElementById("modalDepartment");
const modalBio = document.getElementById("modalBio");
const modalCloseBtn = document.getElementById("modalClose");
let _previouslyFocused = null;
let _focusTrapHandler = null;

function openEmployeeModal(employee) {
  if (!modal) return;
  // save previously focused element
  _previouslyFocused = document.activeElement;
  // show modal and lock scroll
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = 'hidden';
  modalAvatar.src = getEmployeeImageSource(employee);
  modalAvatar.alt = `${employee.name} profile image`;
  modalTitle.textContent = employee.name;
  modalDesignation.textContent = employee.designation;
  modalDepartment.textContent = employee.department;
  modalBio.textContent = employee.bio || "No additional details available.";
  // focus close button and install focus trap
  modalCloseBtn?.focus();
  const focusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
  const focusable = Array.from(modal.querySelectorAll(focusableSelectors)).filter((el) => el.offsetParent !== null);
  if (focusable.length) {
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    _focusTrapHandler = function (ev) {
      if (ev.key !== 'Tab') return;
      if (ev.shiftKey) {
        if (document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', _focusTrapHandler);
  }
}

function closeEmployeeModal() {
  if (!modal) return;
  modal.setAttribute("aria-hidden", "true");
  modalAvatar.src = "";
  // restore scroll and focus
  document.body.style.overflow = '';
  if (_focusTrapHandler) {
    document.removeEventListener('keydown', _focusTrapHandler);
    _focusTrapHandler = null;
  }
  if (_previouslyFocused && typeof _previouslyFocused.focus === 'function') {
    _previouslyFocused.focus();
  }
}

// Close handlers (overlay and button)
document.querySelectorAll('[data-action="close"]').forEach((el) => el.addEventListener("click", closeEmployeeModal));
modalCloseBtn?.addEventListener("click", closeEmployeeModal);
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape" && modal && modal.getAttribute("aria-hidden") === "false") {
    closeEmployeeModal();
  }
});

function renderEmployees() {
  // Recompute the filtered collection on every input change and re-render the grid.
  const filteredEmployees = filterEmployees();
  elements.employeeGrid.innerHTML = "";

  filteredEmployees.forEach((employee) => {
    elements.employeeGrid.appendChild(createCard(employee));
  });

  const visibleCount = filteredEmployees.length;
  elements.visibleEmployees.textContent = visibleCount;
  elements.resultsMeta.textContent =
    visibleCount === 0
      ? "No matching employees found"
      : `Showing ${visibleCount} employee${visibleCount === 1 ? "" : "s"}`;
  elements.emptyState.hidden = visibleCount !== 0;
}

function syncStateFromControls() {
  state.search = elements.searchInput.value;
  state.department = elements.departmentFilter.value;
  state.sort = elements.sortSelect.value;
}

function resetControls() {
  elements.searchInput.value = "";
  elements.departmentFilter.value = "all";
  elements.sortSelect.value = "default";
  syncStateFromControls();
  renderEmployees();
  elements.searchInput.focus();
}

elements.totalEmployees.textContent = employees.length;
populateDepartmentFilter();
renderEmployees();

elements.searchInput.addEventListener("input", () => {
  syncStateFromControls();
  renderEmployees();
});

elements.departmentFilter.addEventListener("change", () => {
  syncStateFromControls();
  renderEmployees();
});

elements.sortSelect.addEventListener("change", () => {
  syncStateFromControls();
  renderEmployees();
});

elements.resetButton.addEventListener("click", resetControls);
