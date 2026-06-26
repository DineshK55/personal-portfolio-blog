import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import type { Blog } from '../components/BlogCard';
import { API_BASE_URL } from '../config';

export const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/blogs/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Blog not found');
        return res.json();
      })
      .then(data => setBlog(data))
      .catch(err => console.error('Error fetching blog detail:', err))
      .finally(() => setLoading(false));
  }, [id]);

  const formatDate = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    } catch {
      return dateStr;
    }
  };

  // Custom Lightweight Markdown Parser
  const parseMarkdown = (markdown: string) => {
    if (!markdown) return null;
    
    // Split by code blocks first
    const parts = markdown.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      // If code block
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.split('\n');
        const language = lines[0].slice(3).trim();
        const code = lines.slice(1, -1).join('\n');
        return (
          <pre key={index} style={{ position: 'relative' }}>
            {language && <span style={{ position: 'absolute', right: '10px', top: '5px', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{language}</span>}
            <code>{code}</code>
          </pre>
        );
      }

      // If normal text block
      const lines = part.split('\n');
      return lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        
        if (trimmed.startsWith('### ')) {
          return <h3 key={`${index}-${lineIdx}`}>{trimmed.slice(4)}</h3>;
        }
        if (trimmed.startsWith('## ')) {
          return <h2 key={`${index}-${lineIdx}`}>{trimmed.slice(3)}</h2>;
        }
        if (trimmed.startsWith('# ')) {
          return <h1 key={`${index}-${lineIdx}`}>{trimmed.slice(2)}</h1>;
        }
        if (trimmed.startsWith('- ')) {
          return <li key={`${index}-${lineIdx}`}>{parseInlineElements(trimmed.slice(2))}</li>;
        }
        if (trimmed.match(/^\d+\.\s/)) {
          return <li key={`${index}-${lineIdx}`}>{parseInlineElements(trimmed.replace(/^\d+\.\s/, ''))}</li>;
        }
        if (trimmed === '') {
          return <br key={`${index}-${lineIdx}`} />;
        }
        return <p key={`${index}-${lineIdx}`}>{parseInlineElements(trimmed)}</p>;
      });
    });
  };

  // Helper to parse inline styles like bold and code highlights
  const parseInlineElements = (text: string) => {
    const boldAndCodeRegex = /(\*\*.*?\*\*|`.*?`)/g;
    const parts = text.split(boldAndCodeRegex);

    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={i}>{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  if (loading) {
    return <div style={{ paddingTop: '40px' }}><p>Loading blog content...</p></div>;
  }

  if (!blog) {
    return (
      <div style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2 className="section-title" style={{ margin: '0 auto 20px', width: 'fit-content' }}>Blog Not Found</h2>
        <p>The post you are trying to view does not exist.</p>
        <Link to="/blogs" className="btn btn-secondary" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> Back to Blogs
        </Link>
      </div>
    );
  }

  const tagsList = blog.tags ? blog.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

  return (
    <div className="blog-detail-container">
      <Link to="/blogs" className="blog-detail-back">
        <ArrowLeft size={16} /> Back to Articles
      </Link>
      
      <h1 className="blog-detail-title">{blog.title}</h1>
      
      <div className="blog-detail-meta">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Calendar size={15} /> {formatDate(blog.created_at)}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <User size={15} /> By {blog.author_name || 'Admin'}
        </span>
        {tagsList.length > 0 && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginLeft: 'auto' }}>
            <Tag size={14} />
            <span style={{ display: 'flex', gap: '5px' }}>
              {tagsList.map((t, i) => (
                <span key={i} className="blog-tag-badge">{t}</span>
              ))}
            </span>
          </span>
        )}
      </div>

      <div className="blog-detail-content">
        {parseMarkdown(blog.content)}
      </div>
    </div>
  );
};
