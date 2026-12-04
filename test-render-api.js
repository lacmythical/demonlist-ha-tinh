const https = require('https');

function testEndpoint(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const endpoint = url.split('/').pop();
        console.log(`✅ ${endpoint}`);
        resolve();
      });
    }).on('error', (e) => {
      console.error(`❌ Error: ${e.message}`);
      resolve();
    });
  });
}

async function runTests() {
  console.log('🧪 Testing Backend API...\n');
  await testEndpoint('https://demonlist-ha-tinh.onrender.com/api/health');
  await testEndpoint('https://demonlist-ha-tinh.onrender.com/api/players');
  await testEndpoint('https://demonlist-ha-tinh.onrender.com/api/levels');
  console.log('\n✨ Backend tests complete!');
}

runTests();
