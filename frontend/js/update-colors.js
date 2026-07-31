const fs = require('fs');
const path = require('path');

// Color mappings - Purple/Pink to Blue
const colors = {
    '#667eea': '#0ea5e9',
    '#764ba2': '#0284c7',
    '#6366f1': '#0ea5e9',
    '#8b5cf6': '#0284c7',
    '#a855f7': '#0369a1',
    '#f472b6': '#0ea5e9',
    '#3b82f6': '#0ea5e9',
    '#2563eb': '#0ea5e9',
    '#1d4ed8': '#0284c7',
};

const files = [
    'index.html',
    'login.html',
    'signup.html',
    'sidebar.html',
    'dashboard.html',
    'resume-upload.html',
    'job-match.html',
    'skill-gap.html',
    'readiness.html',
    'settings.html',
    'interview-prep.html',
    'interview-prepmock-advanced.html',
    'learning-roadmap.html',
    'student-dashboard.html',
    'success.html'
];

console.log('Starting color update...\n');

let successCount = 0;
let skippedCount = 0;

files.forEach(file => {
    const filePath = path.join(process.cwd(), file);
    
    if (fs.existsSync(filePath)) {
        try {
            let content = fs.readFileSync(filePath, 'utf8');
            let changesMade = false;
            let totalChanges = 0;
            
            // Count how many colors need to be changed
            for (let [oldColor] of Object.entries(colors)) {
                const regex = new RegExp(oldColor, 'gi');
                const matches = content.match(regex);
                if (matches) {
                    totalChanges += matches.length;
                }
            }
            
            if (totalChanges > 0) {
                // Create backup file
                fs.writeFileSync(filePath + '.backup', content);
                
                // Replace all colors
                for (let [oldColor, newColor] of Object.entries(colors)) {
                    const regex = new RegExp(oldColor, 'gi');
                    if (regex.test(content)) {
                        content = content.replace(regex, newColor);
                        changesMade = true;
                    }
                }
                
                // Save updated file
                if (changesMade) {
                    fs.writeFileSync(filePath, content);
                    console.log('Updated: ' + file + ' - ' + totalChanges + ' color(s) changed');
                    successCount++;
                }
            } else {
                console.log('Skipped: ' + file + ' - no colors to update');
                skippedCount++;
            }
            
        } catch (error) {
            console.error('Error in ' + file + ': ' + error.message);
        }
    } else {
        console.log('Not found: ' + file);
        skippedCount++;
    }
});

console.log('\n==============================================');
console.log('Color update complete!');
console.log('Updated: ' + successCount + ' files');
console.log('Skipped: ' + skippedCount + ' files');
console.log('==============================================');
console.log('Backup files created with .backup extension');
console.log('Refresh your browser to see the new colors!\n');