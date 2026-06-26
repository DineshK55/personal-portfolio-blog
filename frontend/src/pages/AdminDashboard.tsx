import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, Briefcase, FileText, MessageSquare, 
  Plus, Edit2, Trash2, Check, AlertCircle, X, ExternalLink
} from 'lucide-react';
import type { Project } from '../components/ProjectCard';
import type { Blog } from '../components/BlogCard';
import { API_BASE_URL } from '../config';

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: number;
}

export const AdminDashboard: React.FC = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!token) navigate('/login');
  }, [token, navigate]);

  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'blogs' | 'messages'>('profile');
  
  // Alert Status
  const [alert, setAlert] = useState<{ success: boolean; msg: string } | null>(null);

  // --- TAB 1: PROFILE STATE & ACTIONS ---
  const [profileForm, setProfileForm] = useState({
    name: '', title: '', bio: '', resume_url: '',
    github_url: '', linkedin_url: '', twitter_url: '', email_contact: ''
  });

  const fetchProfile = () => {
    fetch(`${API_BASE_URL}/profile`)
      .then(res => res.json())
      .then(data => {
        if (data.name) {
          setProfileForm({
            name: data.name || '',
            title: data.title || '',
            bio: data.bio || '',
            resume_url: data.resume_url || '',
            github_url: data.github_url || '',
            linkedin_url: data.linkedin_url || '',
            twitter_url: data.twitter_url || '',
            email_contact: data.email_contact || ''
          });
        }
      });
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await fetch(`${API_BASE_URL}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileForm)
      });
      if (res.ok) {
        setAlert({ success: true, msg: 'Profile updated successfully!' });
      } else {
        setAlert({ success: false, msg: 'Failed to update profile.' });
      }
    } catch {
      setAlert({ success: false, msg: 'Network error occurred.' });
    }
  };

  // --- TAB 2: PROJECTS STATE & ACTIONS ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectModal, setProjectModal] = useState<boolean>(false);
  const [projectForm, setProjectForm] = useState({
    id: 0, title: '', description: '', tags: '', demo_url: '', repo_url: ''
  });
  const [isEditingProject, setIsEditingProject] = useState<boolean>(false);

  const fetchProjects = () => {
    fetch(`${API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProjects(data);
      });
  };

  const handleOpenAddProject = () => {
    setProjectForm({ id: 0, title: '', description: '', tags: '', demo_url: '', repo_url: '' });
    setIsEditingProject(false);
    setProjectModal(true);
  };

  const handleOpenEditProject = (p: Project) => {
    setProjectForm({
      id: p.id,
      title: p.title,
      description: p.description,
      tags: p.tags || '',
      demo_url: p.demo_url || '',
      repo_url: p.repo_url || ''
    });
    setIsEditingProject(true);
    setProjectModal(true);
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    const url = isEditingProject 
      ? `${API_BASE_URL}/projects/${projectForm.id}`
      : `${API_BASE_URL}/projects`;
    const method = isEditingProject ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectForm)
      });
      if (res.ok) {
        setProjectModal(false);
        fetchProjects();
        setAlert({ success: true, msg: `Project ${isEditingProject ? 'updated' : 'added'} successfully!` });
      } else {
        setAlert({ success: false, msg: 'Failed to save project.' });
      }
    } catch {
      setAlert({ success: false, msg: 'Network error occurred.' });
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    setAlert(null);
    try {
      const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchProjects();
        setAlert({ success: true, msg: 'Project deleted successfully!' });
      } else {
        setAlert({ success: false, msg: 'Failed to delete project.' });
      }
    } catch {
      setAlert({ success: false, msg: 'Network error.' });
    }
  };

  // --- TAB 3: BLOGS STATE & ACTIONS ---
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [blogModal, setBlogModal] = useState<boolean>(false);
  const [blogForm, setBlogForm] = useState({ id: 0, title: '', content: '', tags: '' });

  const fetchBlogs = () => {
    fetch(`${API_BASE_URL}/blogs`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setBlogs(data);
      });
  };

  const handleOpenEditBlog = (b: Blog) => {
    setBlogForm({ id: b.id, title: b.title, content: b.content, tags: b.tags || '' });
    setBlogModal(true);
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await fetch(`${API_BASE_URL}/blogs/${blogForm.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(blogForm)
      });
      if (res.ok) {
        setBlogModal(false);
        fetchBlogs();
        setAlert({ success: true, msg: 'Blog post updated successfully!' });
      } else {
        setAlert({ success: false, msg: 'Failed to update blog post.' });
      }
    } catch {
      setAlert({ success: false, msg: 'Network error.' });
    }
  };

  const handleDeleteBlog = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    setAlert(null);
    try {
      const res = await fetch(`${API_BASE_URL}/blogs/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchBlogs();
        setAlert({ success: true, msg: 'Blog post deleted successfully!' });
      } else {
        setAlert({ success: false, msg: 'Failed to delete blog.' });
      }
    } catch {
      setAlert({ success: false, msg: 'Network error.' });
    }
  };

  // --- TAB 4: MESSAGES STATE & ACTIONS ---
  const [messages, setMessages] = useState<Message[]>([]);

  const fetchMessages = () => {
    fetch(`${API_BASE_URL}/messages`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setMessages(data);
      });
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      const res = await fetch(`${API_BASE_URL}/messages/${id}/read`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  // Load active tab data
  useEffect(() => {
    if (!token) return;
    if (activeTab === 'profile') fetchProfile();
    if (activeTab === 'projects') fetchProjects();
    if (activeTab === 'blogs') fetchBlogs();
    if (activeTab === 'messages') fetchMessages();
  }, [activeTab, token]);

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleString();
    } catch {
      return dateStr;
    }
  };

  return (
    <div>
      <div className="section-header" style={{ marginBottom: '15px' }}>
        <div>
          <h1 className="section-title">User Dashboard</h1>
          <p className="section-subtitle">Manage portfolio texts, projects, blogs, and reader queries.</p>
        </div>
      </div>

      {alert && (
        <div className={`alert ${alert.success ? 'alert-success' : 'alert-error'}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {alert.success ? <Check size={18} /> : <AlertCircle size={18} />}
          {alert.msg}
          <button onClick={() => setAlert(null)} style={{ background: 'none', border: 'none', marginLeft: 'auto', cursor: 'pointer', color: 'inherit' }}><X size={15} /></button>
        </div>
      )}

      <div className="dashboard-layout">
        {/* Sidebar Nav */}
        <aside className="dashboard-sidebar">
          <button onClick={() => setActiveTab('profile')} className={`dashboard-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}>
            <User size={18} /> Profile Details
          </button>
          <button onClick={() => setActiveTab('projects')} className={`dashboard-tab-btn ${activeTab === 'projects' ? 'active' : ''}`}>
            <Briefcase size={18} /> Projects CRUD
          </button>
          <button onClick={() => setActiveTab('blogs')} className={`dashboard-tab-btn ${activeTab === 'blogs' ? 'active' : ''}`}>
            <FileText size={18} /> Blogs Manager
          </button>
          <button onClick={() => setActiveTab('messages')} className={`dashboard-tab-btn ${activeTab === 'messages' ? 'active' : ''}`}>
            <MessageSquare size={18} /> Messages
          </button>
        </aside>

        {/* Content panel */}
        <main className="dashboard-content-panel glass">
          
          {/* PROFILE MANAGEMENT */}
          {activeTab === 'profile' && (
            <div>
              <div className="dashboard-header">
                <h2 className="dashboard-header-title">Update Profile Settings</h2>
              </div>
              <form onSubmit={handleProfileSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">Display Name</label>
                    <input type="text" className="form-control" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Professional Title</label>
                    <input type="text" className="form-control" value={profileForm.title} onChange={e => setProfileForm({...profileForm, title: e.target.value})} />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Bio Description</label>
                  <textarea className="form-control" value={profileForm.bio} onChange={e => setProfileForm({...profileForm, bio: e.target.value})} style={{ minHeight: '100px' }}></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">GitHub URL</label>
                    <input type="url" className="form-control" value={profileForm.github_url} onChange={e => setProfileForm({...profileForm, github_url: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">LinkedIn URL</label>
                    <input type="url" className="form-control" value={profileForm.linkedin_url} onChange={e => setProfileForm({...profileForm, linkedin_url: e.target.value})} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">Twitter / X URL</label>
                    <input type="url" className="form-control" value={profileForm.twitter_url} onChange={e => setProfileForm({...profileForm, twitter_url: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Email</label>
                    <input type="email" className="form-control" value={profileForm.email_contact} onChange={e => setProfileForm({...profileForm, email_contact: e.target.value})} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Save Profile Changes</button>
              </form>
            </div>
          )}

          {/* PROJECTS MANAGEMENT */}
          {activeTab === 'projects' && (
            <div>
              <div className="dashboard-header">
                <h2 className="dashboard-header-title">Manage Showcase Projects</h2>
                <button onClick={handleOpenAddProject} className="btn btn-primary btn-sm">
                  <Plus size={16} /> Add Project
                </button>
              </div>
              
              <div className="crud-table-wrapper">
                <table className="crud-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Tags</th>
                      <th>Links</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: '600' }}>{p.title}</td>
                        <td>
                          {p.tags.split(',').slice(0, 3).map((t, i) => (
                            <span key={i} className="project-tag" style={{ marginRight: '5px', fontSize: '0.7rem' }}>{t}</span>
                          ))}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            {p.repo_url && <a href={p.repo_url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /></a>}
                            {p.demo_url && <a href={p.demo_url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} style={{ color: 'var(--primary)' }} /></a>}
                          </div>
                        </td>
                        <td>
                          <div className="crud-actions" style={{ justifyContent: 'flex-end' }}>
                            <button onClick={() => handleOpenEditProject(p)} className="btn btn-secondary" style={{ padding: '6px' }} title="Edit"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteProject(p.id)} className="btn btn-danger" style={{ padding: '6px' }} title="Delete"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {projects.length === 0 && (
                      <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No projects found. Add your first project!</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BLOGS MANAGEMENT */}
          {activeTab === 'blogs' && (
            <div>
              <div className="dashboard-header">
                <h2 className="dashboard-header-title">Manage Published Blogs</h2>
              </div>
              
              <div className="crud-table-wrapper">
                <table className="crud-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Tags</th>
                      <th>Date</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogs.map(b => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: '600' }}>{b.title}</td>
                        <td>
                          {b.tags.split(',').slice(0, 2).map((t, i) => (
                            <span key={i} className="blog-tag-badge" style={{ marginRight: '5px', fontSize: '0.65rem' }}>{t}</span>
                          ))}
                        </td>
                        <td style={{ color: 'var(--text-muted)' }}>{new Date(b.created_at).toLocaleDateString()}</td>
                        <td>
                          <div className="crud-actions" style={{ justifyContent: 'flex-end' }}>
                            <button onClick={() => handleOpenEditBlog(b)} className="btn btn-secondary" style={{ padding: '6px' }} title="Edit"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteBlog(b.id)} className="btn btn-danger" style={{ padding: '6px' }} title="Delete"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {blogs.length === 0 && (
                      <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No blog posts published yet. Write posts on the Articles tab!</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MESSAGES VIEW */}
          {activeTab === 'messages' && (
            <div>
              <div className="dashboard-header">
                <h2 className="dashboard-header-title">Inbox Inquiries ({messages.filter(m => !m.is_read).length} Unread)</h2>
              </div>
              
              <div className="messages-list">
                {messages.map(m => (
                  <div key={m.id} className={`message-dashboard-card ${m.is_read ? '' : 'unread'}`}>
                    <div className="message-dashboard-meta">
                      <span className="message-dashboard-sender">{m.name} ({m.email})</span>
                      <span>{formatDate(m.created_at)}</span>
                    </div>
                    {m.subject && <h4 className="message-dashboard-subject">{m.subject}</h4>}
                    <p className="message-dashboard-body">{m.message}</p>
                    
                    {!m.is_read && (
                      <div className="message-dashboard-actions">
                        <button onClick={() => handleMarkAsRead(m.id)} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                          Mark as Read
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {messages.length === 0 && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>Your inbox is currently empty.</p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL FOR ADD/EDIT PROJECT */}
      {projectModal && (
        <div className="modal-overlay" onClick={() => setProjectModal(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{isEditingProject ? 'Edit Project' : 'Add Showcase Project'}</h3>
              <button onClick={() => setProjectModal(false)} className="modal-close-btn"><X size={20} /></button>
            </div>
            <form onSubmit={handleProjectSubmit}>
              <div className="form-group">
                <label className="form-label">Project Title *</label>
                <input type="text" className="form-control" required value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Tags (comma separated) *</label>
                <input type="text" className="form-control" required placeholder="React, Node.js, SQLite" value={projectForm.tags} onChange={e => setProjectForm({...projectForm, tags: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Project Description *</label>
                <textarea className="form-control" required value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} style={{ minHeight: '80px' }}></textarea>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Repo URL</label>
                  <input type="url" className="form-control" value={projectForm.repo_url} onChange={e => setProjectForm({...projectForm, repo_url: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Demo Live URL</label>
                  <input type="url" className="form-control" value={projectForm.demo_url} onChange={e => setProjectForm({...projectForm, demo_url: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer" style={{ margin: 0, paddingBottom: 0 }}>
                <button type="button" onClick={() => setProjectModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">{isEditingProject ? 'Save Changes' : 'Add Project'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FOR EDIT BLOG */}
      {blogModal && (
        <div className="modal-overlay" onClick={() => setBlogModal(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Edit Blog Post</h3>
              <button onClick={() => setBlogModal(false)} className="modal-close-btn"><X size={20} /></button>
            </div>
            <form onSubmit={handleBlogSubmit}>
              <div className="form-group">
                <label className="form-label">Blog Title *</label>
                <input type="text" className="form-control" required value={blogForm.title} onChange={e => setBlogForm({...blogForm, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Tags (comma separated)</label>
                <input type="text" className="form-control" value={blogForm.tags} onChange={e => setBlogForm({...blogForm, tags: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Content *</label>
                <textarea className="form-control" required value={blogForm.content} onChange={e => setBlogForm({...blogForm, content: e.target.value})} style={{ minHeight: '200px' }}></textarea>
              </div>
              <div className="modal-footer" style={{ margin: 0, paddingBottom: 0 }}>
                <button type="button" onClick={() => setBlogModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
