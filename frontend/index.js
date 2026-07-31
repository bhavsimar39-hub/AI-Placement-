const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

// 1. SERVE STATIC FILES
// This allows the server to load css, images, and js files from the current folder
app.use(express.static(__dirname));

// 2. SMART ROUTER
// This automatically finds the .html file when you click a link
// Example: Clicking "/resume" will load "resume.html"
app.get('/:page', (req, res, next) => {
    const pageName = req.params.page;
    const filePath = path.join(__dirname, `${pageName}.html`);

    // Check if the specific html file exists
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        // If file not found, pass to the fallback handler
        next();
    }
});

// 3. FALLBACK ROUTE
// If the user goes to a random link or the root "/", send them to index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 4. START SERVER ON PORT 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Frontend running at http://localhost:${PORT}`);
    console.log(`\nAvailable pages:`);
    console.log(`  - http://localhost:${PORT}/`);
    console.log(`  - http://localhost:${PORT}/login`);
    console.log(`  - http://localhost:${PORT}/signup`);
    console.log(`  - http://localhost:${PORT}/dashboard`);
    console.log(`  - http://localhost:${PORT}/resume-upload`);
    console.log(`  - http://localhost:${PORT}/interview-prep`);
    console.log(`  - http://localhost:${PORT}/interview-prepmock-advanced`);
    console.log(`  - http://localhost:${PORT}/job-match`);
    console.log(`  - http://localhost:${PORT}/skill-gap`);
    console.log(`  - http://localhost:${PORT}/readiness`);
    console.log(`  - http://localhost:${PORT}/settings`);
});