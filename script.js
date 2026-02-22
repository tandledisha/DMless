// // Initialize localStorage with default data
// function initializeData() {
//     if (!localStorage.getItem('recruiters')) {
//         const recruiters = [{
//             email: 'recruiter@dmless.com',
//             password: 'admin123'
//         }];
//         localStorage.setItem('recruiters', JSON.stringify(recruiters));
//     }
    
//     if (!localStorage.getItem('jobs')) {
//         localStorage.setItem('jobs', JSON.stringify([]));
//     }
    
//     if (!localStorage.getItem('candidates')) {
//         localStorage.setItem('candidates', JSON.stringify([]));
//     }
    
//     if (!localStorage.getItem('currentRecruiter')) {
//         localStorage.setItem('currentRecruiter', JSON.stringify(null));
//     }
// }

// // Call initialize on load
// initializeData();

// // Login functionality
// document.addEventListener('DOMContentLoaded', function() {
//     const loginForm = document.getElementById('loginForm');
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             const email = document.getElementById('email').value;
//             const password = document.getElementById('password').value;
            
//             const recruiters = JSON.parse(localStorage.getItem('recruiters'));
//             const recruiter = recruiters.find(r => r.email === email && r.password === password);
            
//             if (recruiter) {
//                 localStorage.setItem('currentRecruiter', JSON.stringify(recruiter));
//                 window.location.href = 'dashboard.html';
//             } else {
//                 alert('Invalid credentials! Use demo credentials.');
//             }
//         });
//     }
    
//     // Load dashboard data
//     if (window.location.pathname.includes('dashboard.html')) {
//         loadDashboardData();
//     }
    
//     // Load hiring form
//     if (window.location.pathname.includes('create-hiring.html')) {
//         loadMCQForm();
//     }
    
//     // Load candidate test
//     if (window.location.pathname.includes('candidate-test.html')) {
//         loadCandidateTest();
//     }
    
//     // Handle resume upload
//     const resumeForm = document.getElementById('resumeForm');
//     if (resumeForm) {
//         resumeForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             const fileInput = document.getElementById('resume');
//             const fileName = fileInput.files[0]?.name || 'resume.pdf';
            
//             // Get current candidate from session
//             const candidateId = sessionStorage.getItem('currentCandidateId');
//             if (candidateId) {
//                 const candidates = JSON.parse(localStorage.getItem('candidates'));
//                 const candidateIndex = candidates.findIndex(c => c.id === candidateId);
                
//                 if (candidateIndex !== -1) {
//                     candidates[candidateIndex].resume = fileName;
//                     candidates[candidateIndex].status = 'Shortlisted';
//                     localStorage.setItem('candidates', JSON.stringify(candidates));
                    
//                     // Store candidate data for result page
//                     sessionStorage.setItem('resultData', JSON.stringify({
//                         name: candidates[candidateIndex].name,
//                         status: 'Shortlisted',
//                         jobRole: candidates[candidateIndex].jobRole
//                     }));
                    
//                     window.location.href = 'result.html';
//                 }
//             }
//         });
//     }
    
//     // Load result page
//     if (window.location.pathname.includes('result.html')) {
//         loadResultPage();
//     }
// });

// // Dashboard Functions
// function loadDashboardData() {
//     const candidates = JSON.parse(localStorage.getItem('candidates')) || [];
    
//     // Update stats
//     document.getElementById('totalApplied').textContent = candidates.length;
//     document.getElementById('knockedOut').textContent = candidates.filter(c => c.status === 'Knocked Out').length;
//     document.getElementById('shortlisted').textContent = candidates.filter(c => c.status === 'Shortlisted').length;
    
//     // Load candidates table
//     const tbody = document.getElementById('candidatesList');
//     tbody.innerHTML = '';
    
//     candidates.forEach(candidate => {
//         const row = document.createElement('tr');
//         row.innerHTML = `
//             <td>${candidate.name}</td>
//             <td>${candidate.jobRole}</td>
//             <td><span class="status-badge ${candidate.status === 'Shortlisted' ? 'status-shortlisted' : 'status-knocked'}">${candidate.status}</span></td>
//             <td>${candidate.resume || 'Not uploaded'}</td>
//         `;
//         tbody.appendChild(row);
//     });
// }

// // MCQ Form Functions
// function loadMCQForm() {
//     const container = document.getElementById('mcqContainer');
    
//     for (let i = 1; i <= 5; i++) {
//         const mcqDiv = document.createElement('div');
//         mcqDiv.className = 'mcq-item';
//         mcqDiv.innerHTML = `
//             <h4>Question ${i}</h4>
//             <input type="text" class="question-input" id="q${i}" placeholder="Enter question" required>
            
//             <div class="options-grid">
//                 <input type="text" class="option-input" id="q${i}a" placeholder="Option A" required>
//                 <input type="text" class="option-input" id="q${i}b" placeholder="Option B" required>
//                 <input type="text" class="option-input" id="q${i}c" placeholder="Option C" required>
//                 <input type="text" class="option-input" id="q${i}d" placeholder="Option D" required>
//             </div>
            
//             <select class="correct-answer" id="q${i}correct" required>
//                 <option value="">Select Correct Answer</option>
//                 <option value="A">A</option>
//                 <option value="B">B</option>
//                 <option value="C">C</option>
//                 <option value="D">D</option>
//             </select>
//         `;
//         container.appendChild(mcqDiv);
//     }
    
//     // Handle form submission
//     const hiringForm = document.getElementById('hiringForm');
//     hiringForm.addEventListener('submit', function(e) {
//         e.preventDefault();
        
//         const jobRole = document.getElementById('jobRole').value;
//         const jobDescription = document.getElementById('jobDescription').value;
        
//         // Collect questions
//         const questions = [];
//         for (let i = 1; i <= 5; i++) {
//             questions.push({
//                 question: document.getElementById(`q${i}`).value,
//                 options: {
//                     A: document.getElementById(`q${i}a`).value,
//                     B: document.getElementById(`q${i}b`).value,
//                     C: document.getElementById(`q${i}c`).value,
//                     D: document.getElementById(`q${i}d`).value
//                 },
//                 correct: document.getElementById(`q${i}correct`).value
//             });
//         }
        
//         // Generate unique ID for job
//         const jobId = 'job_' + Date.now();
//         const jobSlug = jobRole.toLowerCase().replace(/\s+/g, '');
        
//         // Save job
//         const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
//         jobs.push({
//             id: jobId,
//             slug: jobSlug,
//             role: jobRole,
//             description: jobDescription,
//             questions: questions,
//             createdAt: new Date().toISOString()
//         });
//         localStorage.setItem('jobs', JSON.stringify(jobs));
        
//         // Generate and show link
//         const link = `${window.location.origin}/candidate-test.html?job=${jobSlug}`;
//         document.getElementById('hiringLink').textContent = link;
//         document.getElementById('linkContainer').style.display = 'block';
        
//         // Store current job slug for easy access
//         sessionStorage.setItem('currentJobSlug', jobSlug);
//     });
// }

// // Candidate Test Functions
// function loadCandidateTest() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const jobSlug = urlParams.get('job');
    
//     if (!jobSlug) {
//         window.location.href = 'index.html';
//         return;
//     }
    
//     // Load job details
//     const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
//     const job = jobs.find(j => j.slug === jobSlug);
    
//     if (!job) {
//         alert('Job not found!');
//         window.location.href = 'index.html';
//         return;
//     }
    
//     // Display job info
//     const jobInfo = document.getElementById('jobInfo');
//     jobInfo.innerHTML = `
//         <h3>${job.role}</h3>
//         <p>${job.description}</p>
//     `;
    
//     // Display questions
//     const container = document.getElementById('questionsContainer');
//     job.questions.forEach((q, index) => {
//         const questionDiv = document.createElement('div');
//         questionDiv.className = 'question-card';
//         questionDiv.innerHTML = `
//             <div class="question-text">${index + 1}. ${q.question}</div>
//             <div class="options">
//                 <label class="option">
//                     <input type="radio" name="q${index}" value="A" required> A. ${q.options.A}
//                 </label>
//                 <label class="option">
//                     <input type="radio" name="q${index}" value="B" required> B. ${q.options.B}
//                 </label>
//                 <label class="option">
//                     <input type="radio" name="q${index}" value="C" required> C. ${q.options.C}
//                 </label>
//                 <label class="option">
//                     <input type="radio" name="q${index}" value="D" required> D. ${q.options.D}
//                 </label>
//             </div>
//         `;
//         container.appendChild(questionDiv);
//     });
    
//     // Handle test submission
//     const testForm = document.getElementById('testForm');
//     testForm.addEventListener('submit', function(e) {
//         e.preventDefault();
        
//         const candidateName = document.getElementById('candidateName').value;
        
//         // Check answers
//         let allCorrect = true;
//         for (let i = 0; i < job.questions.length; i++) {
//             const selected = document.querySelector(`input[name="q${i}"]:checked`);
//             if (!selected || selected.value !== job.questions[i].correct) {
//                 allCorrect = false;
//                 break;
//             }
//         }
        
//         // Generate candidate ID
//         const candidateId = 'cand_' + Date.now();
        
//         // Save candidate result
//         const candidates = JSON.parse(localStorage.getItem('candidates')) || [];
//         candidates.push({
//             id: candidateId,
//             name: candidateName,
//             jobRole: job.role,
//             jobId: job.id,
//             status: allCorrect ? 'Shortlisted' : 'Knocked Out',
//             resume: null,
//             testDate: new Date().toISOString()
//         });
//         localStorage.setItem('candidates', JSON.stringify(candidates));
        
//         // Store for result page
//         sessionStorage.setItem('resultData', JSON.stringify({
//             name: candidateName,
//             status: allCorrect ? 'Shortlisted' : 'Knocked Out',
//             jobRole: job.role
//         }));
        
//         if (allCorrect) {
//             sessionStorage.setItem('currentCandidateId', candidateId);
//             window.location.href = 'resume-upload.html';
//         } else {
//             window.location.href = 'result.html';
//         }
//     });
// }

// // Result Page Functions
// function loadResultPage() {
//     const resultData = JSON.parse(sessionStorage.getItem('resultData'));
    
//     if (!resultData) {
//         window.location.href = 'index.html';
//         return;
//     }
    
//     const isShortlisted = resultData.status === 'Shortlisted';
    
//     document.getElementById('resultIcon').className = `result-icon ${isShortlisted ? 'success' : 'error'}`;
//     document.getElementById('resultTitle').textContent = isShortlisted ? 
//         'Congratulations!' : 'Sorry, you are knocked out.';
//     document.getElementById('candidateName').textContent = `Candidate: ${resultData.name}`;
//     document.getElementById('candidateStatus').textContent = `Status: ${resultData.status}`;
//     document.getElementById('jobRole').textContent = `Position: ${resultData.jobRole}`;
// }

// // Utility Functions
// function logout() {
//     localStorage.setItem('currentRecruiter', JSON.stringify(null));
//     window.location.href = 'index.html';
// }

// function copyLink() {
//     const link = document.getElementById('hiringLink').textContent;
//     navigator.clipboard.writeText(link);
//     alert('Link copied to clipboard!');
// }

// function goToDashboard() {
//     window.location.href = 'dashboard.html';
// }

// // Check authentication on protected pages
// function checkAuth() {
//     const protectedPages = ['dashboard.html', 'create-hiring.html'];
//     const currentPage = window.location.pathname.split('/').pop();
    
//     if (protectedPages.includes(currentPage)) {
//         const currentRecruiter = JSON.parse(localStorage.getItem('currentRecruiter'));
//         if (!currentRecruiter) {
//             window.location.href = 'index.html';
//         }
//     }
// }

// // Run auth check
// checkAuth();

// ================= INITIALIZE =================
function initializeData() {
    if (!localStorage.getItem('recruiters')) {
        const recruiters = [{
            email: 'recruiter@dmless.com',
            password: 'admin123'
        }];
        localStorage.setItem('recruiters', JSON.stringify(recruiters));
    }

    if (!localStorage.getItem('jobs')) {
        localStorage.setItem('jobs', JSON.stringify([]));
    }

    if (!localStorage.getItem('candidates')) {
        localStorage.setItem('candidates', JSON.stringify([]));
    }

    if (!localStorage.getItem('currentRecruiter')) {
        localStorage.setItem('currentRecruiter', JSON.stringify(null));
    }
}

initializeData();

document.addEventListener('DOMContentLoaded', function () {

    if (document.getElementById('loginForm')) setupLogin();
    if (window.location.pathname.includes('dashboard.html')) loadDashboardData();
    const currentPage = window.location.pathname.split("/").pop();

if (currentPage === "create-hiring.html") {
    loadMCQForm();
}
    if (window.location.pathname.includes('candidate-test.html')) loadCandidateTest();
    if (window.location.pathname.includes('result.html')) loadResultPage();

    if (document.getElementById('resumeForm')) {
        document.getElementById('resumeForm').addEventListener('submit', handleResumeUpload);
    }
});
function handleResumeUpload(e) {
    e.preventDefault();

    const fileInput = document.getElementById("resume");

    if (!fileInput.files.length) {
        alert("Please select a PDF file.");
        return;
    }

    const file = fileInput.files[0];

    if (file.type !== "application/pdf") {
        alert("Only PDF files allowed.");
        return;
    }

    const candidateId = sessionStorage.getItem("currentCandidateId");
    if (!candidateId) {
        alert("Session expired. Please retake test.");
        window.location.href = "home.html";
        return;
    }

    let candidates = JSON.parse(localStorage.getItem("candidates")) || [];

    const index = candidates.findIndex(c => c.id === candidateId);

    if (index === -1) {
        alert("Candidate not found.");
        return;
    }

    candidates[index].resume = file.name;
    candidates[index].status = "Resume Uploaded";

    localStorage.setItem("candidates", JSON.stringify(candidates));

    alert("Resume Uploaded Successfully!");

    window.location.href = "result.html";
}

// ================= LOGIN =================
function setupLogin() {
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        const recruiters = JSON.parse(localStorage.getItem('recruiters'));
        const recruiter = recruiters.find(r => r.email === email && r.password === password);

        if (recruiter) {
            localStorage.setItem('currentRecruiter', JSON.stringify(recruiter));
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials!');
        }
    });
}


// ================= DASHBOARD =================
function loadDashboardData() {
    const candidates = JSON.parse(localStorage.getItem('candidates')) || [];

    document.getElementById('totalApplied').textContent = candidates.length;
    document.getElementById('knockedOut').textContent =
        candidates.filter(c => c.status === 'Knocked Out').length;
    document.getElementById('shortlisted').textContent =
        candidates.filter(c => c.status === 'Shortlisted').length;

    const tbody = document.getElementById('candidatesList');
    tbody.innerHTML = '';

    candidates.forEach(candidate => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${candidate.name}</td>
            <td>${candidate.jobRole}</td>
            <td>
                <span class="status-badge ${candidate.status === 'Shortlisted'
                ? 'status-shortlisted'
                : 'status-knocked'}">
                ${candidate.status}
                </span>
            </td>
            <td>${candidate.resume || 'Not uploaded'}</td>
        `;
        tbody.appendChild(row);
    });
    const ctx = document.getElementById('hiringChart');

if (ctx) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Total', 'Knocked Out', 'Shortlisted'],
            datasets: [{
                label: 'Hiring Stats',
                data: [
                    candidates.length,
                    candidates.filter(c=>c.status==='Knocked Out').length,
                    candidates.filter(c=>c.status==='Shortlisted').length
                ],
                backgroundColor: ['#6366f1','#ef4444','#10b981']
            }]
        }
    });
}
}


// ================= CREATE HIRING =================
function loadMCQForm() {

    const container = document.getElementById("mcqContainer");
    const hiringForm = document.getElementById("hiringForm");

    if (!container || !hiringForm) return;

    container.innerHTML = "";

    // Generate 5 MCQs
    for (let i = 1; i <= 5; i++) {

        const mcqDiv = document.createElement("div");
        mcqDiv.className = "mcq-card";

        mcqDiv.innerHTML = `
            <h4>Question ${i}</h4>

            <input type="text" id="q${i}" placeholder="Enter Question" required>

            <div class="options-row">
                <input type="text" id="q${i}a" placeholder="Option A" required>
                <input type="text" id="q${i}b" placeholder="Option B" required>
            </div>

            <div class="options-row">
                <input type="text" id="q${i}c" placeholder="Option C" required>
                <input type="text" id="q${i}d" placeholder="Option D" required>
            </div>

            <select id="q${i}correct" required>
                <option value="">Select Correct Answer</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
            </select>
        `;

        container.appendChild(mcqDiv);
    }

    // REMOVE OLD EVENT LISTENER ISSUE
    hiringForm.onsubmit = function (e) {
        e.preventDefault();

        const jobRole = document.getElementById("jobRole").value.trim();
        const jobDescription = document.getElementById("jobDescription").value.trim();

        if (!jobRole || !jobDescription) {
            alert("Please fill job role and description");
            return;
        }

        const questions = [];

        for (let i = 1; i <= 5; i++) {

            const correct = document.getElementById(`q${i}correct`).value;

            if (!correct) {
                alert("Select correct answer for all questions");
                return;
            }

            questions.push({
                question: document.getElementById(`q${i}`).value.trim(),
                options: {
                    A: document.getElementById(`q${i}a`).value.trim(),
                    B: document.getElementById(`q${i}b`).value.trim(),
                    C: document.getElementById(`q${i}c`).value.trim(),
                    D: document.getElementById(`q${i}d`).value.trim()
                },
                correct: correct
            });
        }

        const jobId = "job_" + Date.now();
        const jobSlug = jobRole.toLowerCase().replace(/\s+/g, "") + "_" + Date.now();

        let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

        jobs.push({
            id: jobId,
            slug: jobSlug,
            role: jobRole,
            description: jobDescription,
            questions: questions
        });

        localStorage.setItem("jobs", JSON.stringify(jobs));

        const link = window.location.origin + "/candidate-test.html?job=" + jobSlug;

        const linkBox = document.getElementById("hiringLink");
const linkContainer = document.getElementById("linkContainer");

if (!linkBox || !linkContainer) {
    alert("Link container missing in HTML.");
    return;
}

linkBox.innerText = link;
linkContainer.style.display = "block";

        alert("Hiring Link Created Successfully ✔");
    };
}
function copyLink() {
    const text = document.getElementById("hiringLink").innerText;

    navigator.clipboard.writeText(text)
        .then(() => {
            alert("Link Copied!");
        })
        .catch(() => {
            alert("Copy failed.");
        });
}

// ================= CANDIDATE TEST =================
function loadCandidateTest() {

    const jobSlug = new URLSearchParams(window.location.search).get('job');
    if (!jobSlug) return;

    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const job = jobs.find(j => j.slug === jobSlug);
    if (!job) return alert("Job not found!");

    document.getElementById('jobInfo').innerHTML =
        `<h3>${job.role}</h3><p>${job.description}</p>`;

    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';

    job.questions.forEach((q, index) => {
        container.innerHTML += `
            <div class="question-card">
                <p>${index + 1}. ${q.question}</p>
                ${['A','B','C','D'].map(opt => `
                    <label>
                        <input type="radio" name="q${index}" value="${opt}" required>
                        ${opt}. ${q.options[opt]}
                    </label><br>
                `).join('')}
            </div>
        `;
    });

    document.getElementById('testForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const candidateName = document.getElementById('candidateName').value.trim();
        let allCorrect = true;

        for (let i = 0; i < job.questions.length; i++) {
            const selected = document.querySelector(`input[name="q${i}"]:checked`);
            if (!selected || selected.value !== job.questions[i].correct) {
                allCorrect = false;
                break;
            }
        }

        const candidates = JSON.parse(localStorage.getItem('candidates')) || [];
        const candidateId = 'cand_' + Date.now();

        candidates.push({
            id: candidateId,
            name: candidateName,
            jobRole: job.role,
            status: allCorrect ? 'Shortlisted' : 'Knocked Out',
            resume: null
        });

        localStorage.setItem('candidates', JSON.stringify(candidates));

        sessionStorage.setItem('resultData', JSON.stringify({
            name: candidateName,
            status: allCorrect ? 'Shortlisted' : 'Knocked Out',
            jobRole: job.role
        }));

        if (allCorrect) {
            sessionStorage.setItem('currentCandidateId', candidateId);
            window.location.href = 'resume-upload.html';
        } else {
            window.location.href = 'result.html';
        }
    });
}
function logout() {
    localStorage.removeItem("currentRecruiter");
    window.location.href = "home.html";
}

// ================= RESULT =================
function loadResultPage() {
    const data = JSON.parse(sessionStorage.getItem('resultData'));
    if (!data) return;

    const isShortlisted = data.status === 'Shortlisted';

    document.getElementById('resultTitle').textContent =
        isShortlisted ? 'Congratulations!' : 'Sorry, you are knocked out.';

    document.getElementById('candidateName').textContent = "Candidate: " + data.name;
    document.getElementById('candidateStatus').textContent = "Status: " + data.status;
    document.getElementById('jobRole').textContent = "Position: " + data.jobRole;

    document.getElementById('resultIcon').className =
        "result-icon " + (isShortlisted ? "success" : "error");
}

const total = candidates.length;
const shortlisted = candidates.filter(c => c.status === 'Shortlisted').length;

document.getElementById('conversionRate').textContent =
    total ? Math.round((shortlisted / total) * 100) + "%" : "0%";

