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

cvForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim() || "Candidate";
  const email = document.getElementById("email").value.trim();
  const current = document.getElementById("currentTitle").value.trim();
  const target = document.getElementById("targetPosition").value.trim();
  const jd = document.getElementById("jobDesc").value.trim();

  reportCard.style.display = "none";
  loadingCard.style.display = "block";
  loadingCard.scrollIntoView({ behavior: "smooth" });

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
      `CVGlowAI Report for ${name}`;
    document.getElementById("repSubtitle").textContent =
      `Transition: ${current} → ${target}`;

    document.getElementById("repSummary").textContent =
      `Results-driven ${current} transitioning into a ${target} role. Proven ability to bridge technical execution with business needs, leveraging skills in ${uniqueKeywords.slice(0, 3).join(", ")} to deliver measurable operational improvements and clear stakeholder reporting.`;

    document.getElementById("repKeywords").innerHTML = uniqueKeywords
      .map((k) => `<span class="tag">${k}</span>`)
      .join("");

    document.getElementById("repFixes").innerHTML = `
      <li><strong>Reframe your headline:</strong> Update your CV header from <em>"${current}"</em> to <em>"${target} | ${current} Background"</em> so recruiters immediately see alignment.</li>
      <li><strong>Quantify impact:</strong> Replace passive duties ("Responsible for...") with measurable outcomes (e.g., "Reduced reporting turnaround by 30%").</li>
      <li><strong>Mirror JD terminology:</strong> Weave the extracted keywords above into your top 3 bullet points under your most recent role.</li>
      <li><strong>ATS formatting check:</strong> Remove multi-column tables, icons, and text boxes so automated parsers read your work history cleanly.</li>
    `;

    document.getElementById("repLinkedin").innerHTML = `
      <li><strong>Headline formula:</strong> Use <em>"${target} | ${uniqueKeywords.slice(0, 2).join(" & ")} | Driving Business Value"</em>.</li>
      <li><strong>About section:</strong> Open with a 2-sentence hook explaining why your background as a ${current} gives you an edge as a ${target}.</li>
      <li><strong>Featured section:</strong> Pin 1–2 portfolio projects or case studies that directly prove the skills listed in the job description.</li>
    `;

    document.getElementById("repEmailNotice").innerHTML =
      `<strong>Confirmation:</strong> A copy of this optimization report has been queued for delivery to <strong>${email}</strong>.`;

    reportCard.style.display = "block";
    reportCard.scrollIntoView({ behavior: "smooth" });
  }, 1200);
});
