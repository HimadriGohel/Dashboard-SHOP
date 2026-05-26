const fs = require('fs');
const path = require('path');

const srcDir = 'd:/sparrow-backend-tasks/dashboard/adminpanel/src';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.jsx') || file.endsWith('.js')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(srcDir);
let changedFiles = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Replace double quotes
    content = content.replace(/\"http:\/\/localhost:1000(.*?)\"/g, '\`\${import.meta.env.VITE_API_URL}$1\`');
    // Replace single quotes
    content = content.replace(/\'http:\/\/localhost:1000(.*?)\'/g, '\`\${import.meta.env.VITE_API_URL}$1\`');
    // Replace backticks
    content = content.replace(/\`http:\/\/localhost:1000(.*?)\`/g, '\`\${import.meta.env.VITE_API_URL}$1\`');

    // Also replace 192.168.1.46
    content = content.replace(/\"http:\/\/192\.168\.1\.46:1000(.*?)\"/g, '\`\${import.meta.env.VITE_API_URL}$1\`');
    content = content.replace(/\'http:\/\/192\.168\.1\.46:1000(.*?)\'/g, '\`\${import.meta.env.VITE_API_URL}$1\`');
    content = content.replace(/\`http:\/\/192\.168\.1\.46:1000(.*?)\`/g, '\`\${import.meta.env.VITE_API_URL}$1\`');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        changedFiles++;
        console.log('Updated', file);
    }
});
console.log('Changed files:', changedFiles);
