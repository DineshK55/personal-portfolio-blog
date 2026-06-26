const { dbGet, dbRun } = require('../config/database');

const getProfile = async (req, res) => {
  try {
    const profile = await dbGet('SELECT * FROM profiles ORDER BY id ASC LIMIT 1');
    return res.json(profile || {});
  } catch (err) {
    console.error('getProfile error:', err.message);
    return res.status(500).json({ message: 'Error retrieving profile information' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, title, bio, resume_url, github_url, linkedin_url, twitter_url, email_contact } = req.body;
    
    // Check if profile exists
    let profile = await dbGet('SELECT * FROM profiles ORDER BY id ASC LIMIT 1');
    
    if (!profile) {
      // Create one if it does not exist
      await dbRun(
        'INSERT INTO profiles (name, title, bio, resume_url, github_url, linkedin_url, twitter_url, email_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [name || '', title || '', bio || '', resume_url || '', github_url || '', linkedin_url || '', twitter_url || '', email_contact || '']
      );
    } else {
      // Update
      await dbRun(
        `UPDATE profiles SET 
          name = ?, 
          title = ?, 
          bio = ?, 
          resume_url = ?, 
          github_url = ?, 
          linkedin_url = ?, 
          twitter_url = ?, 
          email_contact = ? 
        WHERE id = ?`,
        [
          name !== undefined ? name : profile.name,
          title !== undefined ? title : profile.title,
          bio !== undefined ? bio : profile.bio,
          resume_url !== undefined ? resume_url : profile.resume_url,
          github_url !== undefined ? github_url : profile.github_url,
          linkedin_url !== undefined ? linkedin_url : profile.linkedin_url,
          twitter_url !== undefined ? twitter_url : profile.twitter_url,
          email_contact !== undefined ? email_contact : profile.email_contact,
          profile.id
        ]
      );
    }

    const updatedProfile = await dbGet('SELECT * FROM profiles ORDER BY id ASC LIMIT 1');
    return res.json(updatedProfile);
  } catch (err) {
    console.error('updateProfile error:', err.message);
    return res.status(500).json({ message: 'Error updating profile information' });
  }
};

module.exports = {
  getProfile,
  updateProfile
};
