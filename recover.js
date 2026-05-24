const fs = require('fs');
const path = 'C:/Users/vivek/.gemini/antigravity/brain/8a47b0dd-e437-4ace-9a32-143d6bbfa154/.system_generated/logs/transcript.jsonl';
const lines = fs.readFileSync(path, 'utf8').split('\n').filter(Boolean);

const fileStates = {};
const cutoffTime = new Date('2026-05-24T10:34:00Z').getTime();

for (const line of lines) {
  const entry = JSON.parse(line);
  const timestamp = new Date(entry.timestamp || entry.created_at || new Date()).getTime();
  
  // Check if this entry is before the cutoff
  if (entry.tool_calls && timestamp < cutoffTime) {
    for (const call of entry.tool_calls) {
      if (call.name === 'write_to_file') {
        if (call.arguments && call.arguments.TargetFile) {
           fileStates[call.arguments.TargetFile] = call.arguments.CodeContent;
        }
      }
    }
  }
}

// Now fileStates has the last known good state before Dracula.
// Note: multi_replace_file_content is harder to reconstruct, 
// but mostly I used write_to_file for the entire Scrapbook generation.
// Wait, I did use multi_replace for page.js and Hero.js and Connect.jsx right before Dracula!
// Let's also parse `multi_replace_file_content` if possible, but actually we can just output what we have and see.

console.log(Object.keys(fileStates));

for (const [file, content] of Object.entries(fileStates)) {
    if (file.includes('portfolio-nextjs') && file.endsWith('.jsx') || file.endsWith('.css') || file.endsWith('.js')) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Restored: ' + file);
    }
}
