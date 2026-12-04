#!/usr/bin/env node
/**
 * Test Admin Dashboard API
 * Tests the /api/admin/levels endpoint with auto-ranking
 */

const API_BASE = 'https://demonlist-ha-tinh.onrender.com/api';

// Demo JWT token (replace with real token from login)
const DEMO_TOKEN = 'your_jwt_token_here';

async function testAddLevel() {
    console.log('🧪 Testing Admin Dashboard API\n');

    const testData = {
        level_id: `test_level_${Date.now()}`,
        name: 'Test Level ' + new Date().toLocaleTimeString(),
        author: 'Test Author',
        points: 75,
        youtube_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    };

    console.log('📤 Sending:', JSON.stringify(testData, null, 2));

    try {
        const response = await fetch(`${API_BASE}/admin/levels`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEMO_TOKEN}`
            },
            body: JSON.stringify(testData)
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('❌ Error:', response.status);
            console.error('📋 Response:', JSON.stringify(data, null, 2));
            return;
        }

        console.log('\n✅ Success!');
        console.log('📋 Response:', JSON.stringify(data, null, 2));
        console.log(`\n🏆 Level added with rank: #${data.rank}`);

    } catch (error) {
        console.error('❌ Request failed:', error.message);
    }
}

async function testGetLevels() {
    console.log('\n\n🧪 Testing GET /api/levels\n');

    try {
        const response = await fetch(`${API_BASE}/levels`);
        const levels = await response.json();

        if (!Array.isArray(levels)) {
            console.error('❌ Invalid response');
            return;
        }

        console.log(`✅ Found ${levels.length} levels\n`);
        
        // Sort by rank
        levels.sort((a, b) => a.rank - b.rank);

        console.log('📊 Level Rankings:');
        levels.slice(0, 5).forEach(level => {
            console.log(`  #${level.rank} ${level.name} (${level.points}pts) - ${level.author}`);
        });

        if (levels.length > 5) {
            console.log(`  ... and ${levels.length - 5} more levels`);
        }

    } catch (error) {
        console.error('❌ Request failed:', error.message);
    }
}

// Run tests
(async () => {
    if (DEMO_TOKEN === 'your_jwt_token_here') {
        console.log('⚠️  Please set a valid JWT token in DEMO_TOKEN variable');
        console.log('📌 To get a token:\n');
        console.log('   1. Go to https://demonlist-ha-tinh.vercel.app/login.html');
        console.log('   2. Sign in with Google');
        console.log('   3. Open browser console (F12 → Console)');
        console.log('   4. Run: localStorage.getItem("auth_token")');
        console.log('   5. Copy the token and paste in DEMO_TOKEN\n');
        
        await testGetLevels(); // This doesn't need auth
    } else {
        await testAddLevel();
        await testGetLevels();
    }
})();
