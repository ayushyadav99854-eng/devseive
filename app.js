/**
 * DevSieve Recruiter Screening Tool Application Logic
 */

// --- Pre-seeded Candidate Database ---
let candidates = [
  {
    id: 1,
    name: "Ada Lovelace",
    email: "ada@analyticalengine.net",
    github: "adalovelace",
    languages: ["Python", "C++", "Rust"],
    proficiency: { "Python": 95, "C++": 90, "Rust": 75 },
    commits: 284,
    status: "pending",
    resume: `Education: Master of Mathematics, University of Cambridge.
Experience: 3+ years optimizing algorithmic sequences. Built structural calculation pipelines.
Skills: Expert in hardware low-level abstraction, logic architecture design, and high-performance computation.
Goal: Passionate about developing reliable runtime compilers and systems programming in Rust/C++.`,
    logs: []
  },
  {
    id: 2,
    name: "Linus Torvalds",
    email: "torvalds@linuxfoundation.org",
    github: "torvalds",
    languages: ["C", "Go", "Shell"],
    proficiency: { "C": 98, "Go": 70, "Shell": 85 },
    commits: 192,
    status: "pending",
    resume: `Education: BS in Computer Science, University of Helsinki.
Experience: Founder of key decentralized systems and core operating system code. Specialist in version control architectures.
Skills: In-depth understanding of memory management, file systems, device drivers, and system interfaces.
Goal: Looking to scale highly available microservice platforms using Go and low-level C.`,
    logs: []
  },
  {
    id: 3,
    name: "Grace Hopper",
    email: "grace.hopper@navy.mil",
    github: "amazinggrace",
    languages: ["JavaScript", "Python", "SQL"],
    proficiency: { "JavaScript": 85, "Python": 80, "SQL": 90 },
    commits: 78,
    status: "pending",
    resume: `Education: PhD in Mathematics, Yale University.
Experience: Senior compiler designer. Pioneered higher-level readable compiler structures and testing architectures.
Skills: Automated testing suites, relational databases optimization, API design, and system debugging.
Goal: Seeking a role to improve automation pipelines and continuous integration flows.`,
    logs: []
  },
  {
    id: 4,
    name: "Guido van Rossum",
    email: "guido@python.org",
    github: "gvanrossum",
    languages: ["Python", "TypeScript", "JavaScript"],
    proficiency: { "Python": 100, "TypeScript": 75, "JavaScript": 80 },
    commits: 231,
    status: "shortlisted",
    resume: `Education: MS in Mathematics and Computer Science, University of Amsterdam.
Experience: Creator of language platforms. Principal Engineer working on core interpreters and typing modules.
Skills: Advanced software engineering patterns, language design, static analysis tools, and open-source management.
Goal: Join a team pushing boundary architectures on high-traffic web applications.`,
    logs: [{ type: "shortlisted", timestamp: "2026-06-07 10:30:15", message: "Sent selection mail to guido@python.org" }]
  },
  {
    id: 5,
    name: "Satoshi Nakamoto",
    email: "satoshi@gmx.com",
    github: "bitcoin-satoshi",
    languages: ["C++", "Python", "Go"],
    proficiency: { "C++": 92, "Python": 60, "Go": 82 },
    commits: 12,
    status: "rejected",
    resume: `Education: Independent Cryptographic Researcher.
Experience: Designed peer-to-peer electronic cash protocols, consensus architectures, and distributed ledger security.
Skills: Cryptography, hash algorithms, low-level network sockets, and consensus mechanisms.
Goal: Seeking consulting work in decentralized scaling or security auditing.`,
    logs: [{ type: "rejected", timestamp: "2026-06-07 10:45:22", message: "Sent rejection mail to satoshi@gmx.com" }]
  }
];

let selectedCandidateId = null;
let activeLanguagesFilter = new Set();

// --- DOM References ---
const candidateListContainer = document.getElementById('candidate-list');
const detailPanel = document.getElementById('detail-panel');
const detailPlaceholder = document.getElementById('detail-placeholder');
const detailContent = document.getElementById('detail-content');

// Detail fields
const detailAvatar = document.getElementById('detail-avatar');
const detailName = document.getElementById('detail-name');
const detailEmail = document.getElementById('detail-email');
const detailStatus = document.getElementById('detail-status');
const detailGithubUser = document.getElementById('detail-github-user');
const detailYearCommits = document.getElementById('detail-year-commits');
const gitCalendarGrid = document.getElementById('git-calendar-grid');
const detailLanguages = document.getElementById('detail-languages');
const detailResume = document.getElementById('detail-resume');
const emailLogsList = document.getElementById('email-logs-list');

// Buttons
const btnShortlist = document.getElementById('btn-action-shortlist');
const btnReject = document.getElementById('btn-action-reject');

// Forms & Inputs
const addApplicantForm = document.getElementById('add-applicant-form');
const searchInput = document.getElementById('search-candidate');
const languageFilterContainer = document.getElementById('language-filter-container');
const filterCommits = document.getElementById('filter-commits');
const commitsVal = document.getElementById('commits-val');

// Stats Counters
const statTotal = document.getElementById('stat-total');
const statShortlisted = document.getElementById('stat-shortlisted');
const statRejected = document.getElementById('stat-rejected');
const statPending = document.getElementById('stat-pending');

// Modal
const emailModalOverlay = document.getElementById('email-modal-overlay');
const emailToField = document.getElementById('email-to-field');
const emailSubjectField = document.getElementById('email-subject-field');
const emailBodyField = document.getElementById('email-body-field');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalOkBtn = document.getElementById('modal-ok-btn');
const actionToast = document.getElementById('action-toast');

// --- Initialization ---
function init() {
  renderLanguageFilters();
  renderCandidatesList();
  updateStats();
  
  // Set up event listeners
  searchInput.addEventListener('input', renderCandidatesList);
  filterCommits.addEventListener('input', (e) => {
    commitsVal.textContent = e.target.value;
    renderCandidatesList();
  });
  
  addApplicantForm.addEventListener('submit', handleAddApplicant);
  btnShortlist.addEventListener('click', () => handleAction("shortlisted"));
  btnReject.addEventListener('click', () => handleAction("rejected"));
  
  modalCloseBtn.addEventListener('click', closeModal);
  modalOkBtn.addEventListener('click', closeModal);
}

// --- Render Helper Functions ---

// 1. Stats Counters Update
function updateStats() {
  statTotal.textContent = candidates.length;
  statShortlisted.textContent = candidates.filter(c => c.status === 'shortlisted').length;
  statRejected.textContent = candidates.filter(c => c.status === 'rejected').length;
  statPending.textContent = candidates.filter(c => c.status === 'pending').length;
}

// 2. Generate and Render Unique Languages Badges for Filter
function renderLanguageFilters() {
  const allLangs = new Set();
  candidates.forEach(c => c.languages.forEach(l => allLangs.add(l)));
  
  languageFilterContainer.innerHTML = '';
  allLangs.forEach(lang => {
    const id = `lang-filter-${lang.toLowerCase()}`;
    const badge = document.createElement('div');
    badge.innerHTML = `
      <input type="checkbox" id="${id}" class="lang-badge-input" value="${lang}">
      <label for="${id}" class="lang-badge-label">${lang}</label>
    `;
    
    // Add event listener to input
    const input = badge.querySelector('input');
    input.addEventListener('change', (e) => {
      if (e.target.checked) {
        activeLanguagesFilter.add(lang);
      } else {
        activeLanguagesFilter.delete(lang);
      }
      renderCandidatesList();
    });
    
    languageFilterContainer.appendChild(badge.firstElementChild);
    languageFilterContainer.appendChild(badge.lastElementChild);
  });
}

// 3. Render Candidate Cards
function renderCandidatesList() {
  const searchVal = searchInput.value.toLowerCase().trim();
  const commitMin = parseInt(filterCommits.value, 10);
  
  candidateListContainer.innerHTML = '';
  
  const filtered = candidates.filter(c => {
    // Search query match
    const nameMatch = c.name.toLowerCase().includes(searchVal);
    
    // Commits match
    const commitsMatch = c.commits >= commitMin;
    
    // Languages match
    let langMatch = true;
    if (activeLanguagesFilter.size > 0) {
      langMatch = c.languages.some(lang => activeLanguagesFilter.has(lang));
    }
    
    return nameMatch && commitsMatch && langMatch;
  });
  
  if (filtered.length === 0) {
    candidateListContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 2rem; font-style: italic;">No candidates found matching criteria.</p>`;
    return;
  }
  
  filtered.forEach(c => {
    const card = document.createElement('div');
    card.className = `candidate-card ${c.id === selectedCandidateId ? 'active' : ''}`;
    card.innerHTML = `
      <div class="candidate-header">
        <div>
          <div class="candidate-name">${c.name}</div>
          <div class="candidate-role">${c.email}</div>
        </div>
        <span class="status-badge ${c.status}">${c.status}</span>
      </div>
      <div class="candidate-meta">
        <div class="candidate-languages">
          ${c.languages.slice(0, 3).map(l => `<span class="lang-micro-badge">${l}</span>`).join('')}
        </div>
        <div class="candidate-commits">
          <span class="commits-icon">📊</span> ${c.commits} commits
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => selectCandidate(c.id));
    candidateListContainer.appendChild(card);
  });
}

// 4. Select Candidate and Render Right Detail Panel
function selectCandidate(id) {
  selectedCandidateId = id;
  
  // Highlight active card
  const cards = candidateListContainer.querySelectorAll('.candidate-card');
  cards.forEach((card, index) => {
    const cardCand = candidates[index];
    if (cardCand && cardCand.id === id) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
  
  const c = candidates.find(cand => cand.id === id);
  if (!c) return;
  
  // Toggle Visibility
  detailPlaceholder.style.display = 'none';
  detailContent.style.display = 'flex';
  
  // Fill Data
  const initials = c.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  detailAvatar.textContent = initials;
  detailName.textContent = c.name;
  detailEmail.textContent = c.email;
  detailEmail.href = `mailto:${c.email}`;
  detailGithubUser.textContent = `@${c.github}`;
  detailYearCommits.textContent = c.commits;
  
  // Set Status Badge
  detailStatus.textContent = c.status === 'pending' ? 'Pending Review' : c.status;
  detailStatus.className = `status-badge ${c.status}`;
  
  // Render Github activity calendar grid (371 days: 53 columns * 7 rows)
  renderGithubCalendar(c.commits);
  
  // Render Programming Languages stats progress
  renderLanguagesProficiency(c);
  
  // Render Resume
  detailResume.textContent = c.resume;
  
  // Render action logs
  renderActionLogs(c);
}

// 5. Render Github Calendar Grid
function renderGithubCalendar(totalCommits) {
  gitCalendarGrid.innerHTML = '';
  
  // Total cells = 53 weeks * 7 days = 371 days
  const cellCount = 371;
  
  // Generate levels distributed loosely based on total commits
  // Commits / cellCount gets average commits per day. We randomize.
  let remainingCommits = totalCommits;
  const levels = [];
  
  for (let i = 0; i < cellCount; i++) {
    // Generate weight (make weekends lower activity to look realistic)
    const dayOfWeek = i % 7;
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    let probability = isWeekend ? 0.15 : 0.45;
    
    if (remainingCommits > 0 && Math.random() < probability) {
      // Pick commit count
      const commitBurst = Math.min(remainingCommits, Math.floor(Math.random() * 5) + 1);
      remainingCommits -= commitBurst;
      
      let lvl = 1;
      if (commitBurst > 4) lvl = 4;
      else if (commitBurst > 2) lvl = 3;
      else if (commitBurst > 1) lvl = 2;
      
      levels.push(lvl);
    } else {
      levels.push(0);
    }
  }
  
  // If there are still commits, spread them around randomly
  while (remainingCommits > 0) {
    const randIdx = Math.floor(Math.random() * cellCount);
    levels[randIdx] = Math.min(4, levels[randIdx] + 1);
    remainingCommits--;
  }

  // Render cells in DOM
  levels.forEach(lvl => {
    const cell = document.createElement('div');
    cell.className = `git-cell ${lvl > 0 ? `lvl-${lvl}` : ''}`;
    gitCalendarGrid.appendChild(cell);
  });
}

// 6. Render Languages Progress
function renderLanguagesProficiency(candidate) {
  detailLanguages.innerHTML = '';
  candidate.languages.forEach(lang => {
    const pct = candidate.proficiency[lang] || 50;
    
    const row = document.createElement('div');
    row.className = 'lang-progress-row';
    row.innerHTML = `
      <div class="lang-progress-meta">
        <span>${lang}</span>
        <span>${pct}%</span>
      </div>
      <div class="lang-progress-bar">
        <div class="lang-progress-fill" style="width: ${pct}%"></div>
      </div>
    `;
    detailLanguages.appendChild(row);
  });
}

// 7. Render Logs
function renderActionLogs(candidate) {
  emailLogsList.innerHTML = '';
  if (candidate.logs.length === 0) {
    emailLogsList.innerHTML = `<span style="color: var(--text-muted); font-style: italic;">No actions taken yet.</span>`;
    return;
  }
  
  candidate.logs.forEach(log => {
    const logEl = document.createElement('div');
    logEl.className = `email-log-item ${log.type}`;
    logEl.innerHTML = `
      <span>[${log.timestamp}] ${log.message}</span>
      <span>${log.type === 'shortlisted' ? '✓ SELECT' : '✗ REJECT'}</span>
    `;
    emailLogsList.appendChild(logEl);
  });
}

// --- Form & Action Handlers ---

// 1. Add New Candidate
function handleAddApplicant(e) {
  e.preventDefault();
  
  const name = document.getElementById('input-name').value.trim();
  const email = document.getElementById('input-email').value.trim();
  const github = document.getElementById('input-github').value.trim();
  const rawLangs = document.getElementById('input-languages').value;
  const resume = document.getElementById('input-resume').value.trim();
  
  const languages = rawLangs.split(',').map(l => l.trim()).filter(l => l.length > 0);
  
  // Assign dummy proficiencies
  const proficiency = {};
  languages.forEach(lang => {
    proficiency[lang] = Math.floor(Math.random() * 40) + 60; // 60-100%
  });
  
  const newCandidate = {
    id: Date.now(),
    name,
    email,
    github,
    languages,
    proficiency,
    commits: Math.floor(Math.random() * 250) + 15, // 15-265 commits
    status: "pending",
    resume,
    logs: []
  };
  
  candidates.unshift(newCandidate); // Add to beginning
  
  // Reset Form
  addApplicantForm.reset();
  
  // Update UI
  renderLanguageFilters();
  renderCandidatesList();
  updateStats();
  
  // Auto-select the newly added candidate
  selectCandidate(newCandidate.id);
  
  showToastNotification("Applicant added and parsed successfully!");
}

// 2. Handle Decision Actions (Shortlist/Reject)
function handleAction(actionType) {
  const c = candidates.find(cand => cand.id === selectedCandidateId);
  if (!c) return;
  
  // Update status
  c.status = actionType;
  
  // Create timestamp
  const now = new Date();
  const timeStr = now.toISOString().slice(0, 19).replace('T', ' ');
  
  // Log message
  const msg = actionType === 'shortlisted' 
    ? `Sent selection mail to ${c.email}` 
    : `Sent rejection mail to ${c.email}`;
    
  c.logs.unshift({
    type: actionType,
    timestamp: timeStr,
    message: msg
  });
  
  // Update UI Stats, Details Panel, List Row status
  updateStats();
  selectCandidate(c.id);
  renderCandidatesList();
  
  // Open simulated email modal
  triggerEmailSimulation(c, actionType);
}

// 3. Show Toast
function showToastNotification(text) {
  actionToast.querySelector('span').textContent = text;
  actionToast.classList.add('show');
  setTimeout(() => {
    actionToast.classList.remove('show');
  }, 3000);
}

// 4. Modal Triggers
function triggerEmailSimulation(candidate, actionType) {
  emailToField.textContent = `${candidate.name} <${candidate.email}>`;
  
  let subject = "";
  let body = "";
  
  if (actionType === 'shortlisted') {
    subject = `🎉 Invitation to Interview - DevSieve Tech Team`;
    body = `Dear ${candidate.name},

Congratulations! We reviewed your application profile on DevSieve and were highly impressed by your experience.

Your GitHub profile (@${candidate.github}) indicates strong active contribution metrics (${candidate.commits} commits in the last year), and your proficiency in ${candidate.languages.join(', ')} aligns perfectly with our stack.

Here is a brief summary of what caught our attention:
- Strong repository contribution frequency
- Expertise matched with resume:
  "${candidate.resume.split('\n')[0]}"

We would like to invite you for a 45-minute technical screen next week. Please let us know your availability.

Best regards,
DevSieve Hiring Board
careers@devsieve.io`;
  } else {
    subject = `Your Application Status - DevSieve`;
    body = `Dear ${candidate.name},

Thank you for your interest in joining the engineering team at DevSieve.

Our hiring board reviewed your application details, GitHub metrics, and professional experience. Unfortunately, we are not moving forward with your application at this stage.

We encourage you to keep contributing to open source, and we will retain your resume in our database for future opportunities that match your skillset.

Wishing you the best in your search.

Sincerely,
DevSieve Hiring Board
careers@devsieve.io`;
  }
  
  emailSubjectField.textContent = subject;
  emailBodyField.textContent = body;
  
  emailModalOverlay.classList.add('show');
}

function closeModal() {
  emailModalOverlay.classList.remove('show');
  showToastNotification("Action logged & applicant notified!");
}

// Run App Init on Load
document.addEventListener('DOMContentLoaded', init);
init();
