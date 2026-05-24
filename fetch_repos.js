const https = require('https');

https.get('https://api.github.com/users/Vivek300705/repos?per_page=100', { headers: { 'User-Agent': 'Node.js' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const repos = JSON.parse(data);
    if (Array.isArray(repos)) {
      const filtered = repos.map(r => ({ name: r.name, description: r.description, html_url: r.html_url, homepage: r.homepage, language: r.language, topics: r.topics }));
      require('fs').writeFileSync('repos.json', JSON.stringify(filtered, null, 2));
      console.log('Done, found ' + filtered.length + ' repos');
    } else {
      console.error(repos);
    }
  });
});
