const jobs = [
  {
    id: '1',
    title: "Full Stack Developer",
    company: "Meridian Analytics",
    location: "Islamabad",
    type: "Full-time",
    level: "Mid",
    salaryMin: "79000",
    salaryMax: "136000",
    skills: ["TypeScript", "Java", "Python"],
    posted: "Posted today",
  },
  {
    id: '2',
    title: "Frontend Developer",
    company: "NovaTech Solutions",
    location: "Saudi Arabia",
    type: "Full-time",
    level: "Mid",
    salaryMin: "75000",
    salaryMax: "125000",
    skills: ["React", "TypeScript", "CSS"],
    posted: "Posted today",
  },
  {
    id: '3',
    title: "Backend Developer",
    company: "CloudCore Inc.",
    location: "Lahore",
    type: "Full-time",
    level: "Senior",
    salaryMin: "95000",
    salaryMax: "145000",
    skills: ["Node.js", "Python", "MongoDB"],
    posted: "Posted 1 day ago",
  },
  {
    id: '4',
    title: "Software Engineer",
    company: "Vertex Labs",
    location: "Rawalpindi",
    type: "Full-time",
    level: "Mid",
    salaryMin: "82000",
    salaryMax: "130000",
    skills: ["Java", "Spring", "SQL"],
    posted: "Posted 2 days ago",
  },
  {
    id: '5',
    title: "React Developer",
    company: "Bright Digital",
    location: "Karachi",
    type: "Full-time",
    level: "Junior",
    salaryMin: "65000",
    salaryMax: "95000",
    skills: ["React", "JavaScript", "Redux"],
    posted: "Posted 2 days ago",
  },
  {
    id: '6',
    title: "DevOps Engineer",
    company: "Skyline Systems",
    location: "Riyadh",
    type: "Full-time",
    level: "Senior",
    salaryMin: "100000",
    salaryMax: "150000",
    skills: ["AWS", "Docker", "Kubernetes"],
    posted: "Posted 3 days ago",
  },
  {
    id: '7',
    title: "Mobile App Developer",
    company: "PixelWorks",
    location: "Rawalpindi",
    type: "Full-time",
    level: "Mid",
    salaryMin: "78000",
    salaryMax: "120000",
    skills: ["React Native", "JavaScript", "Firebase"],
    posted: "Posted 3 days ago",
  },
  {
    id: '8',
    title: "Python Developer",
    company: "DataSphere",
    location: "Multan",
    type: "Full-time",
    level: "Mid",
    salaryMin: "80000",
    salaryMax: "128000",
    skills: ["Python", "Django", "PostgreSQL"],
    posted: "Posted 4 days ago",
  },
  {
    id: '9',
    title: "UI Developer",
    company: "Creative Stack",
    location: "Qatar",
    type: "Full-time",
    level: "Junior",
    salaryMin: "60000",
    salaryMax: "90000",
    skills: ["HTML", "CSS", "JavaScript"],
    posted: "Posted 4 days ago",
  },
  {
    id: '10',
    title: "Software Developer",
    company: "TechBridge Corp.",
    location: "Faisalabad",
    type: "Full-time",
    level: "Mid",
    salaryMin: "72000",
    salaryMax: "115000",
    skills: ["C++", "Python", "Git"],
    posted: "Posted 5 days ago",
  },
  {
    id: '11',
    title: "Cloud Engineer",
    company: "NextWave Technologies",
    location: "Faisalabad",
    type: "Full-time",
    level: "Senior",
    salaryMin: "105000",
    salaryMax: "155000",
    skills: ["AWS", "Terraform", "Docker"],
    posted: "Posted 5 days ago",
  },
  {
    id: '12',
    title: "JavaScript Developer",
    company: "CodeCraft Inc.",
    location: "Karachi",
    type: "Contract",
    level: "Mid",
    salaryMin: "70000",
    salaryMax: "90000",
    skills: ["React", "Node"],
    posted: "Posted 6 days ago",
  },
];

const RESPONSIBILITIES = [
  "Own a core piece of the product from design through delivery.",
  "Partner closely with cross-functional teammates to ship reliably.",
  "Bring a strong point of view on quality and pace.",
  "Mentor teammates and raise the bar on craft.",
  "Turn ambiguous problems into a clear, workable plan.",
  "Talk directly to customers and bring their reality back to the team.",
];
const REQUIREMENTS = [
  "A track record of shipping real work, not just side projects.",
  "Comfort working with incomplete information.",
  "Clear written and verbal communication.",
  "Experience collaborating across time zones.",
  "A portfolio or work history you can walk us through.",
];

let currentTab = "search";
let currentJLastJobIndex = 5;
let applicationCount = 0;
let currentTrackerFilter = 'all';

let applications = loadApplications();
let saved = loadSaved() || [];

function storeApplications() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function storeSaved() {
  localStorage.setItem('saved', JSON.stringify(Array.from(saved)));
}

function loadSaved() {
  try {
    
    return (JSON.parse(localStorage.getItem('saved')) || []);
  } catch (e) {
    console.log("Error loadSaved runs");
    return ;
  }
}
function loadApplications() {
  try {
    return JSON.parse(localStorage.getItem('applications')) || {};
  } catch (e) {
    console.log("Error loadAppl.. runs");
    return {};
  }
}

function setApplicationStatus(job, status) {
  if (!applications[job.id]) return;
  applications[job.id].status = status;
  applications[job.id].updatedAt = Date.now();
  storeApplications();
  getJobs();
  viewSubmitedJob(job);
  // renderTrackerCount();
  if (currentTab == "tracker") showTrackerList();
}

const tab_tracker = document.getElementById("tab-tracker");
const tracker_count = document.getElementById("tracker-count");
const tab_search = document.getElementById("tab-search");

const view_tracker = document.getElementById("view-tracker");
const view_search = document.getElementById("view-search");

function switchView(view) {

  const isSearch = view === "search";
  
  view_search.hidden = (view !== "search");
  view_tracker.hidden = (view !== "tracker");

  if (isSearch) {
    tab_search.classList.add("active");
    tab_tracker.classList.remove("active");
    currentTab = "search";
  }
  else{
    
    showTrackerList();
    tab_search.classList.remove("active");
    tab_tracker.classList.add("active");
    currentTab = "tracker";
  }
}
function applicationCountFn() {
  tracker_count.textContent = Object.keys(applications).length;
}
tab_search.addEventListener("click", () => switchView("search"));
tab_tracker.addEventListener("click", () => switchView("tracker"));

const job_grid = document.querySelector("#job-grid");
const result_count = document.querySelector("#results-count");

const job_type_filter = document.querySelector("#f-type");
const job_location_filter = document.querySelector("#f-location");
const job_experience_filter = document.querySelector("#f-experience");
const job_salary_filter = document.querySelector("#f-salary");
const search_input = document.querySelector("#search-input");

const backdrop = document.getElementById("backdrop");
const modalEl = document.getElementById("modal");

const load_more_btn = document.querySelector("#load-more-btn");

result_count.innerText = jobs.length;

function getJobs() {
  job_grid.innerHTML = jobs
    .filter((job) => {
      return (
        (
        search_input.value === "" ||
        job.title.toLowerCase().includes(search_input.value.toLowerCase()) ||
        (job.skills.some((skill) =>
          skill.toLowerCase().includes(search_input.value.toLowerCase()))
        )
      ) &&
         (
        
          (job_location_filter.value === "Any location" ||
            job.location === job_location_filter.value) &&
          (job_type_filter.value === "Any type" ||
            job.type === job_type_filter.value) &&
          (job_salary_filter.value === "No minimum" ||
            (job.salaryMin <=
             job_salary_filter.value
            &&
            job.salaryMax >=
             job_salary_filter.value
            )
            ) &&
          (job_experience_filter.value === "Any level" ||
            job.level === job_experience_filter.value))
      )
    })
    .slice(0, currentJLastJobIndex)
    .map(
      (job) =>
        `
      <div class="job-card" data-id="${job.id}">
        <div class="card-top">
      ${
        applications[job.id] ?
           `<div class="stamp">${
              applications[job.id].status
            }</div>`
          : ""
      }
          <div>
            <h3>${job.title}</h3>
            <div class="company">${job.company}</div>
          </div>
  
          <button
            type="button"
            class="star-btn"
            data-action="save"
            data-id="${job.id}"
          >
          ${saved.includes(job.id) ?
            '★'
            :
            '☆'
          }
          </button>
        </div>
  
        <div class="card-meta">
          <span class="chip">${job.location}</span>
          - 
          <span class="chip type">${job.type}</span>
          - 
          <span class="chip">${job.level}</span>
        </div>
  
        <div class="salary mono">
          $${job.salaryMin}-
          $${job.salaryMax}
          / yr
        </div>
  
        <div class="tag-row">
          ${job.skills
            .slice(0, 3)
            .map((skill) => `<span class="tag">${skill}</span>`)
            .join("")}
        </div>
  
        <div class="posted">
          ${job.posted}
        </div>
  
        <div class="card-actions">
          <button type="button" class="btn secondary small" data-action="view">
            View details
          </button>
  
          <button type="button" class="btn small"  data-action="apply">${
            applications[job.id] ? "View application" : "Apply"
          }
        </div>
      </div>
    `
    )
    .join("");
}

// jobsave thru card
job_grid.addEventListener("click", function(e) {
  const btn = e.target.closest("[data-action='save']");
      if (btn) {
        const jobId = btn.dataset.id;
          
        if (!saved.includes(jobId)) saved.push(jobId);
        else saved = saved.filter((id) => id !== jobId);
        
        storeSaved();
        getJobs();
      }
});

// serch and side filters
search_input.addEventListener("input", (e) => {
  getJobs();
});

job_type_filter.addEventListener("change", (e) => {
  getJobs();
});
job_location_filter.addEventListener("change", (e) => {
  getJobs();
});
job_experience_filter.addEventListener("change", (e) => {
  getJobs();
});
job_salary_filter.addEventListener("change", (e) => {
  getJobs();
});

const clear_filters = document.getElementById("clear-filters");
clear_filters.addEventListener("click", function (){
  
  job_type_filter.value = "Any type";
  job_location_filter.value = "Any location";
  job_experience_filter.value = "Any level";
  job_salary_filter.value = "No minimum";
  getJobs();
});

// load more jobs
load_more_btn.addEventListener("click", () => {
  if (currentJLastJobIndex < jobs.length) {
    currentJLastJobIndex += 2;
    getJobs();
  }
});

// modal open/close
function openModal(modalType, jobid) {
  const job = jobs.find((j) => j.id == jobid);

  if (modalType === "apply") showApplyForm(job);
  else if (modalType === "view") viewJobDetails(job);
  else if(modalType === "appliedJob") viewSubmitedJob(job);

  backdrop.hidden = false;
}
function closeModal() {
  backdrop.hidden = true;
  modalEl.innerHTML = "";
}

backdrop.addEventListener("click", function(event) {
  // Only close if the user clicked directly on the backdrop container
  if (event.target === backdrop) {
    closeModal();
  }
});

// view detail
job_grid.addEventListener("click", function (event) {
  const viewBtn = event.target.closest('[data-action="view"]');

  if (viewBtn) {
    const card = viewBtn.closest(".job-card");

    openModal("view", card?.dataset.id);
  }
});

function viewJobDetails(job) {
  
  const isSaved = saved.includes(job.id);
  const isApplied = applications[job.id];
  modalEl.innerHTML = `
      <div class="modal-head" data-id="${job.id}">
        <div>
          <h2 id="modal-title">${job.title}</h2>
          <div class="company">${job.company} · ${job.location}</div>
        </div>
        <button type="button" class="modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="modal-body">
        <div class="meta-strip">
          <span class="chip type">${job.type}</span>
          <span class="chip">${job.level} level</span>
          <span class="chip mono">${job.salary}</span>
        </div>


        <h3 class="section-label">What you'll do</h3>
        <ul>${RESPONSIBILITIES.map((r) => `<li>${r}</li>`).join("")}</ul>

        <h3 class="section-label">What we're looking for</h3>
        <ul>${REQUIREMENTS.map((r) => `<li>${r}</li>`).join("")}</ul>

        <h3 class="section-label">Skills &amp; tools</h3>
        
      <div class="tag-row">${job.skills
        .slice(0, 3)
        .map((skill) => `<span class="tag">* ${skill} </span>`)
        .join("")}</div>

        <p style="margin-top:16px;" class="posted">${job.posted}</p>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn secondary" data-action="save">${
          isSaved ? "★ Saved" : "☆ Save job"
        }</button>
        <button type="button" class="btn" data-action="apply">${
          isApplied ? "View application" : "Apply now"
        }</button>
      </div>
    `;
  modalEl.querySelector(".modal-close").addEventListener("click", closeModal);
  modalEl.querySelector('[data-action="save"]').addEventListener("click",() => {
      
      if (!(saved.includes(job.id))) saved.push(job.id)
        else{
          saved = saved.filter(id => id !== job.id);
          if (currentTab === "tracker") {
            closeModal();
          }
        }

      storeSaved();
      getJobs();
      viewJobDetails(job);

      if (currentTab === "tracker") showTrackerList();

  });
  modalEl.querySelector('[data-action="apply"]').addEventListener("click",() => {
        
      openModal("apply", job.id);
  });
}
// apply job
job_grid.addEventListener("click", function (event) {
  const applyBtn = event.target.closest('[data-action="apply"]');

  if (applyBtn) {
    const card = applyBtn.closest(".job-card");

    openModal("apply", card?.dataset.id);
  }
});

function showApplyForm(job) {
  if (applications[job.id]) {
    viewSubmitedJob(job);
    return; 
  }
  modalEl.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="modal-title">Apply — ${job.title}</h2>
          <div class="company">${job.company} · ${job.location}</div>
        </div>
        <button type="button" class="modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="modal-body">
        <form id="apply-form">
          <div class="form-field" data-field="name">
            <label for="af-name">Full name</label>
            <input type="text" id="af-name" autocomplete="name" 
              minlength="3"
              maxlength="15"
              required
            >
            <div class="field-error">Enter your full name.</div>
          </div>
          <div class="form-field" data-field="email">
            <label for="af-email">Email address</label>
            <input type="email" id="af-email" autocomplete="email"
              required
            >
            <div class="field-error">Enter a valid email address.</div>
          </div>
          <div class="form-field" data-field="resume">
            <label for="af-resume">Resume or portfolio link (optional)</label>
            <input type="text" id="af-resume" placeholder="https://…" autocomplete="url"
              required
            >
            <div class="field-error">That doesn't look like a valid link — include https://</div>
          </div>
          <div class="form-field" data-field="note">
            <label for="af-note">Note to the hiring team</label>
            <textarea id="af-note" placeholder="A few sentences on why this role is a fit…"
              minlength="20"
              maxlength="70"
              required
            ></textarea>
            <div class="field-error">Say a little more — at least 20 characters.</div>
          </div>
          <p class="form-hint">It also updates your other tabs.</p>
          </form>
          </div>
          <div class="modal-foot">
        <button type="button" class="btn" data-action="submit-apply" type="submit" form="apply-form">Submit application</button>
        <button type="button" class="btn secondary" data-action="cancel">Cancel</button>
      </div>
    `;
  modalEl.querySelector(".modal-close").addEventListener("click", closeModal);
  modalEl
    .querySelector('[data-action="cancel"]')
    .addEventListener("click", closeModal);
  modalEl
    .querySelector('[data-action="submit-apply"]')
    .addEventListener("click", () => {
      const form = modalEl.querySelector("form");

      if (!form.checkValidity()) {
          form.reportValidity();
          return;
      }

      submitApplyForm(job)
  });
    
}

function submitApplyForm(job) {

  const name = document.getElementById("af-name").value.trim();
  const email = document.getElementById("af-email").value.trim();
  const resume = document.getElementById("af-resume").value.trim();
  const note = document.getElementById("af-note").value.trim();

  applications[job.id] = {
    status: "Applied",
    name,
    email,
    resume,
    note,
    appliedAt: Date.now(),
    updatedAt: Date.now(),
  };

  
  // toast("Application submitted — tracking it under Applied");
  applicationCountFn();
  viewSubmitedJob(job);
  if (currentTab === "tracker") showTrackerList();
    else getJobs();
  storeApplications();
  
}
// submited view
function viewSubmitedJob(job) {
  const app = applications[job.id];
  if (!app) {
    viewJobDetails(job);
    return;
  }
  modalEl.innerHTML = `
    <div class="modal-head">
      <div>
        <h2 id="modal-title">${job.title}</h2>
        <div class="company">${job.company} · ${
    job.location
  }</div>
      </div>
      <button type="button" class="modal-close" aria-label="Close">&times;</button>
    </div>
    <div class="modal-body">
      <div class="stamp ${
        app.status
      }" style="position:static; display:inline-block; transform:rotate(-4deg); margin-bottom:16px;">${
    app.status
  }</div>
      <h3 class="section-label">Submitted as</h3>
      <p>${app.name} · ${app.email}</p>
      ${
        app.note
          ? `<h3 class="section-label">Your note</h3><p>${
              app.note 
            } dsa f</p>`
          : ""
      }
      <h3 class="section-label">Timeline</h3>
      <p class="posted">Applied ${new Date(
        app.appliedAt
      ).toLocaleDateString()} · Last updated ${new Date(
    app.updatedAt
  ).toLocaleDateString()}</p>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn danger-line small" data-action="withdraw">Withdraw application</button>
      <div class="status-inline">
        <label for="status-select" style="font-size:12.5px; color:var(--ink-soft);">Status</label>
        <select id="status-select">
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
    </div>
  `;
  modalEl.querySelector("#status-select").value = app.status;
  modalEl.querySelector(".modal-close").addEventListener("click", closeModal);
  modalEl
    .querySelector('[data-action="withdraw"]')
    .addEventListener("click", () => {
      // withdrawApplication(job.id);
      delete applications[job.id];
      closeModal();
      storeApplications();
      getJobs();
      if(currentTab == "tracker") showTrackerList();
      viewSubmitedJob(job);
      applicationCountFn();
    });
  modalEl.querySelector("#status-select").addEventListener("change", (e) => {
    setApplicationStatus(job, e.target.value)
  });

}
// + tracker list section +
function showTrackerList(){
  
  let entries = [];
  
  const list = document.getElementById("tracker-list");

  const appliedIds = Object.keys(applications)

  const allIds = [...new Set([...saved, ...appliedIds])];
  
  entries = allIds.map((id) => {
    const status = [];
  
    if (saved.includes(id)) {
      status.push("saved");
    }
  
    if (appliedIds.includes(id)) {
      status.push(applications[id].status);
    }
  
    return { id, status };
  });

  list.innerHTML = "";
  if (entries.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <h3>${
          currentTrackerFilter === "all" ? "Nothing tracked yet" : "Nothing here yet"
        }</h3>
        <p>${
          currentTrackerFilter === "all"
            ? "Save a job or submit an application from Search jobs, and it lands here automatically."
            : "Jobs will show up in this tab once they match this status."
        }</p>
      </div>`;
    return;
  }

  entries
  .filter((entry) => {
    if (currentTrackerFilter === "all") return true;
    return entry.status.includes(currentTrackerFilter);
  })
  .forEach((entry) => {
    
    const job = jobs.find(job => job.id == entry.id);
    if (!job) return;
    const app = applications[entry.id];
    const row = document.createElement("div");
    row.className = "tracker-row";
    row.innerHTML = `
      <div class="row-main">
        <h4>${job.title}</h4>
        <div class="row-sub">${job.company} · ${
      job.location
    } · ${job.salary}</div>
        ${
          app
            ? `<div class="row-dates">Applied ${new Date(
                app.appliedAt
              ).toLocaleDateString()} · Updated ${new Date(
                app.updatedAt
              ).toLocaleDateString()}</div>`
            : `<div class="row-dates">Saved for later</div>`
        }
      </div>
      <span class="status-pill ${
        app ? app.status : "st-saved"
      }">${app ? app.status : "Saved"}</span>
      <div class="row-controls">
        ${
          app
            ? `<select aria-label="Change status for ${
                job.title
              }" data-id="${job.id}" class="row-status-select">
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>`
            : ""
        }
        <button type="button" class="btn ghost small" data-action="row-view" data-id="${
          job.id
        }">View</button>
      </div>
    `;
    if (app) {
      const sel = row.querySelector(".row-status-select");
      sel.value = app.status;
      sel.addEventListener("change", (e) => {
        setApplicationStatus(job, e.target.value);
        // toast("Status updated to " + e.target.value);
      });
    }
    row
      .querySelector('[data-action="row-view"]')
      .addEventListener("click", () =>
        openModal('appliedJob',job.id)
      );
    list.appendChild(row);
  });
}

view_tracker.querySelector("#tracker-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-status]");
  if (!btn) return;
  document
    .querySelectorAll("#tracker-tabs button")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentTrackerFilter = btn.dataset.status;
  showTrackerList();
});

// ======= init
applicationCountFn();
if (currentTab === "search") {
  getJobs();
}else{
  showTrackerList();
}

// track and changes, across differnt tabs 
window.addEventListener("storage", (event) => {
  if (event.key === "saved") {
    
    saved = loadSaved();
    if (currentTab === "tracker") showTrackerList();
    else getJobs();
  }
  if(event.key === "applications"){
    
    applications = loadApplications();
    applicationCountFn();
    if (currentTab === "tracker") showTrackerList();
    else getJobs();
  }
});