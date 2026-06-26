const { dbGet, dbRun, dbAll } = require('../config/database');

const getProjects = async (req, res) => {
  try {
    const projects = await dbAll('SELECT projects.*, users.name as author_name FROM projects LEFT JOIN users ON projects.user_id = users.id ORDER BY projects.created_at DESC');
    return res.json(projects);
  } catch (err) {
    console.error('getProjects error:', err.message);
    return res.status(500).json({ message: 'Error retrieving projects' });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, tags, image_url, demo_url, repo_url } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const userId = req.user.id;
    const result = await dbRun(
      'INSERT INTO projects (title, description, tags, image_url, demo_url, repo_url, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, description, tags || '', image_url || '', demo_url || '', repo_url || '', userId]
    );

    const newProject = await dbGet('SELECT * FROM projects WHERE id = ?', [result.lastID]);
    return res.status(201).json(newProject);
  } catch (err) {
    console.error('createProject error:', err.message);
    return res.status(500).json({ message: 'Error creating project' });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, tags, image_url, demo_url, repo_url } = req.body;

    const project = await dbGet('SELECT * FROM projects WHERE id = ?', [id]);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await dbRun(
      'UPDATE projects SET title = ?, description = ?, tags = ?, image_url = ?, demo_url = ?, repo_url = ? WHERE id = ?',
      [
        title || project.title,
        description || project.description,
        tags !== undefined ? tags : project.tags,
        image_url !== undefined ? image_url : project.image_url,
        demo_url !== undefined ? demo_url : project.demo_url,
        repo_url !== undefined ? repo_url : project.repo_url,
        id
      ]
    );

    const updatedProject = await dbGet('SELECT * FROM projects WHERE id = ?', [id]);
    return res.json(updatedProject);
  } catch (err) {
    console.error('updateProject error:', err.message);
    return res.status(500).json({ message: 'Error updating project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    
    const project = await dbGet('SELECT * FROM projects WHERE id = ?', [id]);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await dbRun('DELETE FROM projects WHERE id = ?', [id]);
    return res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    console.error('deleteProject error:', err.message);
    return res.status(500).json({ message: 'Error deleting project' });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject
};
