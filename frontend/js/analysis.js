document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("analyzeBtn");
    const fileInput = document.getElementById("resumeFile");
    const resultBox = document.getElementById("results");

    btn.addEventListener("click", () => {

        const file = fileInput.files[0];

        // ======================
        // FILE VALIDATION
        // ======================
        if (!file) {
            alert("Please upload a resume first!");
            return;
        }

        const allowed = ["pdf", "doc", "docx"];
        const ext = file.name.split(".").pop().toLowerCase();

        if (!allowed.includes(ext)) {
            alert("Invalid file! Only PDF, DOC, DOCX are allowed.");
            return;
        }

        // ======================
        // SIMPLE QUALITY SCORE
        // ======================
        let score = 0;

        // PDF is more professional
        if (ext === "pdf") score += 40;
        else score += 30;

        // Size check
        if (file.size > 200000) score += 30;  
        else score += 15;

        // Name contains something like "resume"?
        if (/resume|cv/i.test(file.name)) score += 20;

        // Format bonus
        score += Math.floor(Math.random() * 10);

        // Final Score Limit
        if (score > 100) score = 100;

        // ======================
        // AI SUGGESTIONS
        // ======================
        const suggestions = [
            "✔ Add measurable achievements (numbers, percentages).",
            "✔ Include 2–3 strong technical projects.",
            "✔ Improve the skills section with tools & frameworks.",
            "✔ Add a short professional summary.",
            "✔ Ensure formatting and spacing are consistent.",
            "✔ Add relevant certifications if any.",
            "✔ Include GitHub or LinkedIn for better credibility."
        ];

        const randomSuggestions = suggestions
            .sort(() => 0.5 - Math.random())
            .slice(0, 4)
            .map(s => `<div class="analysis-item">${s}</div>`)
            .join("");

        // ======================
        // SHOW RESULTS
        // ======================
        resultBox.style.display = "block";
        resultBox.innerHTML = `
            <h3>AI Resume Analysis Result</h3>

            <p><strong>Resume Quality Score:</strong> ${score}/100</p>

            <h4>AI Suggestions:</h4>
            ${randomSuggestions}
        `;
    });
});
