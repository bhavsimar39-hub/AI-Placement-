function calculateReadiness() {

    const gpaValue = parseFloat(document.getElementById("gpaInput").value);
    const resumeFile = document.getElementById("resumeFile").files[0];
    const scoreDisplay = document.getElementById("readinessValue");
    const insightsBox = document.getElementById("aiInsights");

    if (isNaN(gpaValue) || gpaValue < 0 || gpaValue > 10) {
        alert("Please enter a valid GPA between 0 and 10.");
        return;
    }

    // GPA → 60% weight
    const gpaScore = (gpaValue / 10) * 60;

    let resumeScore = 0;

    if (resumeFile) {
        const ext = resumeFile.name.split(".").pop().toLowerCase();
        const docTypes = ["pdf", "doc", "docx"];

        if (docTypes.includes(ext)) resumeScore = 40;     // Best case
        else resumeScore = 20;                            // Images or others
    } else {
        resumeScore = 10;                                 // No resume
    }

    const finalScore = Math.round(gpaScore + resumeScore);

    animateScore(finalScore, scoreDisplay);

    // AI Insights
    let insights = `
        <strong>GPA Contribution:</strong> ${gpaScore.toFixed(1)} / 60<br>
        <strong>Resume Quality Contribution:</strong> ${resumeScore} / 40<br><br>
    `;

    if (finalScore >= 85) {
        insights += "🔥 <strong>Excellent readiness!</strong> You are highly competitive for top roles.";
    } else if (finalScore >= 65) {
        insights += "👍 <strong>Good score.</strong> Improve resume formatting slightly.";
    } else if (finalScore >= 45) {
        insights += "⚠ <strong>Moderate readiness.</strong> Work on GPA & resume improvement.";
    } else {
        insights += "❌ <strong>Low readiness.</strong> Improve GPA and upload a proper resume document.";
    }

    insightsBox.innerHTML = insights;
}


// Smooth number animation for score
function animateScore(target, element) {
    let current = 0;
    const step = Math.ceil(target / 40);

    const interval = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        element.innerText = current + "%";
    }, 20);
}
