const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Google OAuth Setup
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

console.log('🔍 Environment Check:');
console.log(`   SUPABASE_URL: ${supabaseUrl ? '✅ Set' : '❌ Missing'}`);
console.log(`   SUPABASE_SERVICE_ROLE_KEY: ${supabaseServiceKey ? '✅ Set' : '❌ Missing'}`);
console.log(`   GOOGLE_CLIENT_ID: ${process.env.GOOGLE_CLIENT_ID ? '✅ Set' : '❌ Missing'}`);
console.log(`   JWT_SECRET: ${process.env.JWT_SECRET ? '✅ Set' : '❌ Missing'}`);
console.log(`   NODE_ENV: ${process.env.NODE_ENV || 'development'}`);

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ FATAL: Missing Supabase credentials!');
  console.error('   Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  console.error('   in Render Environment Variables');
  process.exit(1);
}

let supabase;
try {
  supabase = createClient(supabaseUrl, supabaseServiceKey);
  console.log('✅ Supabase client initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize Supabase client:', error.message);
  process.exit(1);
}

// ====================================================
// AUTHENTICATION MIDDLEWARE
// ====================================================

function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ====================================================
// OAUTH & AUTH ENDPOINTS
// ====================================================

// 1. Google OAuth Login
app.post('/api/auth/google', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'No token provided' });
    }

    // Verify Google token
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const { sub, email, name, picture } = payload;

    // Check if user exists, create if not
    let { data: user, error: userError } = await supabase
      .from('players')
      .select('*')
      .eq('google_id', sub)
      .single();

    if (userError || !user) {
      // Create new user
      const username = name.replace(/\s+/g, '_').toLowerCase();
      const { data: newUser, error: createError } = await supabase
        .from('players')
        .insert([{
          username: username + '_' + Date.now(),
          email,
          google_id: sub,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (createError) throw createError;
      user = newUser;
    }

    // Create JWT token
    const jwtToken = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token: jwtToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('❌ Google OAuth Error:', error.message);
    console.error('Full error:', error);
    res.status(400).json({ error: 'Invalid Google token: ' + error.message });
  }
});

// 2. Manual Login (username/password)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Missing credentials' });
    }

    // For now, just verify username exists
    // In production, use bcrypt for password hashing
    const { data: user, error } = await supabase
      .from('players')
      .select('*')
      .eq('username', username)
      .single();

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Create JWT token
    const jwtToken = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token: jwtToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// 3. Verify Token
app.post('/api/auth/verify', verifyToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// 4. Logout (frontend removes token)
app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// ====================================================
// API ENDPOINTS
// ====================================================

// 1. Get all players with ranking
app.get('/api/players', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .order('rank', { ascending: true })
      .limit(100);
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error('Error fetching players:', err);
    res.status(500).json({ error: 'Failed to fetch players' });
  }
});

// 2. Get top 10 leaderboard
app.get('/api/leaderboard', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .order('rank', { ascending: true })
      .limit(10);
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// 3. Get all levels with creator/verifier info
app.get('/api/levels', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('levels')
      .select('*')
      .order('rank', { ascending: true })
      .limit(100);
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error('Error fetching levels:', err);
    res.status(500).json({ error: 'Failed to fetch levels' });
  }
});

// 4. Get single level details
app.get('/api/levels/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('levels')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error('Error fetching level details:', err);
    res.status(500).json({ error: 'Failed to fetch level' });
  }
});

// 5. Get player profile
app.get('/api/players/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error('Error fetching player profile:', err);
    res.status(500).json({ error: 'Failed to fetch player' });
  }
});

// 6. Submit a new record (level completion)
app.post('/api/records', async (req, res) => {
  try {
    const { player_id, level_id, video_url, progress } = req.body;

    if (!player_id || !level_id || !video_url) {
      return res.status(400).json({ error: 'Missing required fields: player_id, level_id, video_url' });
    }

    // Validate progress if provided
    const validProgress = progress ? Math.min(100, Math.max(0, parseInt(progress))) : 100;

    const { data, error } = await supabase
      .from('records')
      .insert([{
        player_id,
        level_id,
        video_url,
        progress: validProgress,
        status: 'PENDING',
        submitted_at: new Date().toISOString()
      }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error('Error submitting record:', err);
    res.status(500).json({ error: 'Failed to submit record', details: err.message });
  }
});

// 7. Get pending records for admin approval
app.get('/api/admin/records', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('records')
      .select('*')
      .eq('status', 'PENDING')
      .order('submitted_at', { ascending: false });
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error('Error fetching pending records:', err);
    res.status(500).json({ error: 'Failed to fetch records' });
  }
});

// 8. Approve/reject a record (admin only)
app.patch('/api/admin/records/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const { data, error } = await supabase
      .from('records')
      .update({
        status,
        reviewed_at: new Date().toISOString(),
        reviewer_notes: notes
      })
      .eq('id', req.params.id)
      .select();
    
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    console.error('Error updating record:', err);
    res.status(500).json({ error: 'Failed to update record' });
  }
});

// 9. Create a new level (admin)
app.post('/api/admin/levels', verifyToken, async (req, res) => {
  try {
    const { name, author, youtube_url, points, level_id } = req.body;

    if (!name || !author || !youtube_url || points === undefined || !level_id) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, author, youtube_url, points, level_id' 
      });
    }

    // Get all existing levels and calculate new rank based on points
    const { data: allLevels, error: fetchError } = await supabase
      .from('levels')
      .select('id, points, rank');
    
    if (fetchError) throw fetchError;

    // Auto-calculate rank: count how many levels have higher points
    const newRank = (allLevels?.filter(l => l.points > points).length || 0) + 1;

    // Update ranks for levels with equal or lower points that need adjustment
    if (allLevels && allLevels.length > 0) {
      const levelsToUpdate = allLevels.filter(l => l.points <= points && l.rank >= newRank);
      
      for (const level of levelsToUpdate) {
        await supabase
          .from('levels')
          .update({ rank: level.rank + 1 })
          .eq('id', level.id);
      }
    }

    const { data, error } = await supabase
      .from('levels')
      .insert([{
        id: level_id,
        name,
        author,
        youtube_url,
        points,
        rank: newRank,
        status: 'APPROVED',
        created_at: new Date().toISOString()
      }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error('Error creating level:', err);
    res.status(500).json({ error: 'Failed to create level', details: err.message });
  }
});

// 10. Delete a level (admin)
app.delete('/api/admin/levels/:id', verifyToken, async (req, res) => {
  try {
    const { data: levelToDelete, error: fetchError } = await supabase
      .from('levels')
      .select('rank')
      .eq('id', req.params.id)
      .single();
    
    if (fetchError || !levelToDelete) {
      return res.status(404).json({ error: 'Level not found' });
    }

    // Delete the level
    const { error: deleteError } = await supabase
      .from('levels')
      .delete()
      .eq('id', req.params.id);
    
    if (deleteError) throw deleteError;

    // Update ranks for levels below deleted level
    const { error: updateError } = await supabase
      .from('levels')
      .update({ rank: supabase.raw('rank - 1') })
      .gt('rank', levelToDelete.rank);
    
    if (updateError) throw updateError;

    res.json({ message: 'Level deleted successfully' });
  } catch (err) {
    console.error('Error deleting level:', err);
    res.status(500).json({ error: 'Failed to delete level', details: err.message });
  }
});

// 11. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// ====================================================
// ERROR HANDLING & SERVER START
// ====================================================

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`🔗 Supabase connected: ${supabaseUrl}`);
  console.log('📡 API endpoints ready:');
  console.log('   GET  /api/players');
  console.log('   GET  /api/leaderboard');
  console.log('   GET  /api/levels');
  console.log('   POST /api/records');
  console.log('   GET  /api/admin/records');
  console.log('   PATCH /api/admin/records/:id');
});
