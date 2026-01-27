// Fixed resume-upload.js - Now actually sends to backend

const API_BASE = "http://localhost:5000/api";

document.getElementById("uploadBtn").addEventListener("click", async () => {
    const fileInput = document.getElementById("resumeFile");
    if (!fileInput.files.length) {
        alert("Please upload a resume first!");
        return;
    }

    const file = fileInput.files[0];
    const fileName = file.name.toLowerCase();

    // Validation
    if (!fileName.endsWith('.pdf') && !fileName.endsWith('.doc') && !fileName.endsWith('.docx')) {
        alert("Upload PDF or DOCX only!");
        return;
    }

    // Show loading state
    document.getElementById("uploadBtn").disabled = true;
    document.getElementById("uploadBtn").innerText = "Processing...";

    try {
        // Step 1: Upload resume to backend
        const formData = new FormData();
        formData.append("resume", file);

        const token = localStorage.getItem("token");
        
        const uploadResponse = await fetch(`${API_BASE}/resume/upload`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            },
            body: formData
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResult.success) {
            alert("Upload failed: " + uploadResult.message);
            return;
        }

        // Step 2: Display analysis results
        displayAnalysis(uploadResult);

        // Step 3: Reload dashboard to show updated job matches
        alert("Resume processed successfully! Check your dashboard for job matches.");
        
    } catch (error) {
        console.error("Upload error:", error);
        alert("Error processing resume. Please try again.");
    } finally {
        document.getElementById("uploadBtn").disabled = false;
        document.getElementById("uploadBtn").innerText = "Upload & Analyze";
    }
});

function displayAnalysis(result) {
    document.getElementById("analysisBox").style.display = "block";

    // Display strengths
    const strengths = result.analysis?.strengths || ["Resume processed successfully"];
    document.getElementById("strengthList").innerHTML = 
        strengths.map(s => `<li>${s}</li>`).join("");

    // Display weaknesses
    const weaknesses = result.analysis?.weaknesses || ["Add more quantifiable achievements"];
    document.getElementById("weaknessList").innerHTML = 
        weaknesses.map(w => `<li>${w}</li>`).join("");

    // Display detected skills
    const skills = result.analysis?.skills || [];
    document.getElementById("skillList").innerText = 
        skills.length > 0 ? skills.join(", ") : "No skills detected";

    // Display projects
    const projects = result.analysis?.projects || [];
    document.getElementById("projectList").innerText = 
        projects.length > 0 ? projects.join(", ") : "Not detected";

    // Display experience level
    document.getElementById("expLevel").innerText = 
        result.analysis?.experienceLevel || "Entry Level";
}