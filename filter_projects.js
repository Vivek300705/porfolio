const fs = require('fs');
const data = fs.readFileSync('lib/data.js', 'utf8');

const startIndex = data.indexOf('export const projects = [');
const endIndex = data.indexOf('];', startIndex) + 2;

const projectsStr = data.substring(startIndex, endIndex).replace('export const projects = ', 'module.exports = ');
fs.writeFileSync('temp_projects.js', projectsStr);
const projects = require('./temp_projects.js');

const liveProjects = projects.filter(p => p.live && p.live.trim() !== '');

let newProjectsStr = `export const projects = [\n`;
liveProjects.forEach(p => {
  newProjectsStr += `  ${JSON.stringify(p)},\n`;
});
newProjectsStr += `];\n`;

const finalData = data.substring(0, startIndex) + newProjectsStr + data.substring(endIndex);
fs.writeFileSync('lib/data.js', finalData);
fs.unlinkSync('temp_projects.js');
console.log('Filtered projects, kept ' + liveProjects.length);
