const BACKEND_URL =
  "https://script.google.com/macros/s/AKfycbzxvfnmvuZbb5uW8IJ7wSMizVojfRKkl1Hp_ccVHlPt2WIdO4NQ4mqbQAxI6E-NImKcFA/exec";

const sampleBtn = document.getElementById("sampleBtn");
const cvForm = document.getElementById("cvForm");
const loadingCard = document.getElementById("loading");
const reportCard = document.getElementById("report");

sampleBtn.addEventListener("click", () => {
  document.getElementById("fullName").value = "Thabo Ndlovu";
  document.getElementById("email").value = "thabo.ndlovu@example.com";
  document.getElementById("phone").value = "+27 82 555 0194";
  document.getElementById("linkedin").value =
    "https://linkedin.com/in/thabo-ndlovu";
  document.getElementById("currentTitle").value = "IT Support Technician";
  document.getElementById("targetPosition").value =
    "Junior Data & Business Intelligence Analyst";
  document.getElementById("jobDesc").value =
    "We are looking for a Junior Data Analyst skilled in SQL, Power BI, Python, data modeling, stakeholder reporting, and dashboard automation to turn business data into actionable insights.";
  document.getElementById("consent").checked = true;
});

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

cvForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim() || "Candidate";
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const linkedin = document.getElementById("linkedin").value.trim();
  const current = document.getElementById("currentTitle").value.trim();
  const target = document.getElementById("targetPosition").value.trim();
  const jd = document.getElementById("jobDesc").value.trim();
  const fileInput = document.getElementById("cvFile");

  reportCard.style.display = "none";
  loadingCard.style.display = "block";
  loadingCard.scrollIntoView({ behavior: "smooth" });

  // Read PDF as base64 if uploaded
  let cvBase64 = null;
  let cvMimeType = null;
  let cvFileName = null;

  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    cvFileName = file.name;
    cvMimeType = file.type;
    if (file.type === "application/pdf") {
      cvBase64 = await readFileAsBase64(file);
    }
  }

  // Send to Google Apps Script (Logs to Sheet + Runs Gemini AI + Emails Report)
  fetch(BACKEND_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: name,
      email,
      phone,
      linkedin,
      currentTitle: current,
      targetPosition: target,
      jobDesc: jd,
      cvFileName,
      cvMimeType,
      cvBase64,
    }),
  }).catch((err) => console.error("Backend error:", err));

  // Show instant on-screen preview while the full AI email arrives
  setTimeout(() => {
    loadingCard.style.display = "none";

    const stopWords = new Set([
      "about",
      "above",
      "after",
      "again",
      "against",
      "with",
      "from",
      "that",
      "this",
      "have",
      "will",
      "your",
      "into",
      "looking",
      "skilled",
      "turn",
      "business",
      "data",
    ]);

    const words = jd
      .replace(/[^a-zA-Z0-9\s+#]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stopWords.has(w.toLowerCase()));

    const uniqueKeywords = [...new Set(words)].slice(0, 8);
    if (uniqueKeywords.length === 0) {
      uniqueKeywords.push(
        "Analytics",
        "Reporting",
        "Stakeholder Management",
        "Problem Solving",
      );
    }

    document.getElementById("repTitle").textContent =
      `CVGlowAI Preview for ${name}`;
    document.getElementById("repSubtitle").textContent =
      `Transition: ${current} → ${target}`;
    document.getElementById("repSummary").textContent =
      `Results-driven ${current} transitioning into a ${target} role. Proven ability to bridge technical execution with business needs, leveraging skills in ${uniqueKeywords.slice(0, 3).join(", ")} to deliver measurable operational improvements.`;

    document.getElementById("repKeywords").innerHTML = uniqueKeywords
      .map((k) => `<span class="tag">${k}</span>`)
      .join("");

    document.getElementById("repFixes").innerHTML = `
      <li><strong>Reframe your headline:</strong> Update your CV header from <em>"${current}"</em> to <em>"${target} | ${current} Background"</em>.</li>
      <li><strong>Quantify impact:</strong> Replace passive duties with measurable outcomes.</li>
      <li><strong>Mirror JD terminology:</strong> Weave the extracted keywords above into your top 3 bullet points.</li>
    `;

    document.getElementById("repLinkedin").innerHTML = `
      <li><strong>Headline formula:</strong> <em>"${target} | ${uniqueKeywords.slice(0, 2).join(" & ")} | Driving Business Value"</em>.</li>
      <li><strong>About section:</strong> Open with a 2-sentence hook connecting your ${current} background to ${target}.</li>
    `;

    document.getElementById("repEmailNotice").innerHTML =
      `<strong>Full AI Report Sent:</strong> Your complete Gemini-powered ATS analysis, skills gap breakdown, and tailored cover letter have been emailed to <strong>${email}</strong> (check your inbox in ~15 seconds).`;

    reportCard.style.display = "block";
    reportCard.scrollIntoView({ behavior: "smooth" });
  }, 1500);
});
