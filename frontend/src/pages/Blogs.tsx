import React, { useEffect, useState } from 'react';
import { BlogCard } from '../components/BlogCard';
import type { Blog } from '../components/BlogCard';
import { useAuth } from '../context/AuthContext';
import { Plus, X, Search, BookOpen, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../config';

export const Blogs: React.FC = () => {
  const { user, token } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  
  // Modal State for New Blog
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [form, setForm] = useState({ title: '', content: '', tags: '' });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = () => {
    fetch(`${API_BASE_URL}/blogs`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setBlogs(data);
      })
      .catch(err => console.error('Error fetching blogs:', err))
      .finally(() => setLoading(false));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      setError('Title and content are required.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/blogs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setModalOpen(false);
        setForm({ title: '', content: '', tags: '' });
        // Refresh list
        fetchBlogs();
      } else {
        setError(data.message || 'Failed to create blog post.');
      }
    } catch (err) {
      setError('Network error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredBlogs = blogs.filter(blog => {
    const query = search.toLowerCase();
    return (
      blog.title.toLowerCase().includes(query) ||
      blog.tags.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Articles & Insights</h1>
          <p className="section-subtitle">Writing about programming, web design, and system architecture.</p>
        </div>
        
        {user && (
          <button onClick={() => setModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> New Post
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <div style={{ position: 'relative', margin: '30px 0 40px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search blogs by title or tag..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '45px' }}
        />
        <Search size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-muted)' }} />
      </div>

      {/* Blogs Grid */}
      {loading ? (
        <p>Loading articles...</p>
      ) : filteredBlogs.length > 0 ? (
        <div className="blogs-grid">
          {filteredBlogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <BookOpen size={48} style={{ marginBottom: '15px' }} />
          <p>No articles found matching "{search}".</p>
        </div>
      )}

      {/* Integrated Modal for Inline Blog Creation */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Publish a New Blog Post</h3>
              <button onClick={() => setModalOpen(false)} className="modal-close-btn">
                <X size={20} />
              </button>
            </div>
            
            {error && (
              <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle size={18} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Blog Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="e.g. Unleashing Grid Layouts in CSS"
                  value={form.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tags (comma separated)</label>
                <input
                  type="text"
                  name="tags"
                  className="form-control"
                  placeholder="e.g. CSS, Design, Frontend"
                  value={form.tags}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Content (Supports Markdown) *</label>
                <textarea
                  name="content"
                  className="form-control"
                  placeholder="Write your article body here. You can use markdown titles, bullet points, and code snippets..."
                  style={{ minHeight: '220px' }}
                  value={form.content}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <div className="modal-footer" style={{ margin: 0, paddingBottom: 0 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Publishing...' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
