const { dbGet, dbRun, dbAll } = require('../config/database');

const getBlogs = async (req, res) => {
  try {
    const blogs = await dbAll('SELECT blogs.*, users.name as author_name FROM blogs LEFT JOIN users ON blogs.user_id = users.id ORDER BY blogs.created_at DESC');
    return res.json(blogs);
  } catch (err) {
    console.error('getBlogs error:', err.message);
    return res.status(500).json({ message: 'Error retrieving blogs' });
  }
};

const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await dbGet('SELECT blogs.*, users.name as author_name FROM blogs LEFT JOIN users ON blogs.user_id = users.id WHERE blogs.id = ?', [id]);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    return res.json(blog);
  } catch (err) {
    console.error('getBlogById error:', err.message);
    return res.status(500).json({ message: 'Error retrieving blog post' });
  }
};

const createBlog = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const userId = req.user.id;
    const result = await dbRun(
      'INSERT INTO blogs (title, content, tags, user_id) VALUES (?, ?, ?, ?)',
      [title, content, tags || '', userId]
    );

    const newBlog = await dbGet('SELECT * FROM blogs WHERE id = ?', [result.lastID]);
    return res.status(201).json(newBlog);
  } catch (err) {
    console.error('createBlog error:', err.message);
    return res.status(500).json({ message: 'Error creating blog post' });
  }
};

const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, tags } = req.body;
    
    // Check if blog exists
    const blog = await dbGet('SELECT * FROM blogs WHERE id = ?', [id]);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found' });
    }

    await dbRun(
      'UPDATE blogs SET title = ?, content = ?, tags = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [title || blog.title, content || blog.content, tags !== undefined ? tags : blog.tags, id]
    );

    const updatedBlog = await dbGet('SELECT * FROM blogs WHERE id = ?', [id]);
    return res.json(updatedBlog);
  } catch (err) {
    console.error('updateBlog error:', err.message);
    return res.status(500).json({ message: 'Error updating blog post' });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    
    const blog = await dbGet('SELECT * FROM blogs WHERE id = ?', [id]);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found' });
    }

    await dbRun('DELETE FROM blogs WHERE id = ?', [id]);
    return res.json({ message: 'Blog post deleted successfully' });
  } catch (err) {
    console.error('deleteBlog error:', err.message);
    return res.status(500).json({ message: 'Error deleting blog post' });
  }
};

module.exports = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
};
