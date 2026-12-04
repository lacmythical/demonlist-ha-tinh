const http = require('http');

function testEndpoint(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`\n📍 ${url}`);
        try {
          console.log(JSON.stringify(JSON.parse(data), null, 2));
        } catch (e) {
          console.log(data);
        }
        resolve();
      });
    }).on('error', (e) => {
      console.error(`Error: ${e.message}`);
      resolve();
    });
  });
}

async function runTests() {
  const endpoints = [
    'http://localhost:3001/api/health',
    'http://localhost:3001/api/players',
    'http://localhost:3001/api/leaderboard',
    'http://localhost:3001/api/levels'
  ];

  for (const url of endpoints) {
    await testEndpoint(url);
  }
  
  console.log('\n✅ All tests complete!');
}

runTests();
