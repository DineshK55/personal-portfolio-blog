import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

export interface Blog {
  id: number;
  title: string;
  content: string;
  tags: string;
  created_at: string;
  author_name?: string;
}

interface BlogCardProps {
  blog: Blog;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const tagsList = blog.tags ? blog.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
  
  // Format Date
  const formatDate = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    } catch {
      return dateStr;
    }
  };

  // Strip Markdown headers/formatting for excerpt
  const getExcerpt = (text: string) => {
    const plainText = text
      .replace(/[#*`[\]]/g, '') // remove markdown symbols
      .replace(/\n+/g, ' ')     // replace newlines with space
      .trim();
    return plainText.length > 150 ? plainText.substring(0, 150) + '...' : plainText;
  };

  return (
    <div className="blog-card">
      <div className="blog-card-body">
        <div className="blog-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Calendar size={13} /> {formatDate(blog.created_at)}
          </span>
          {blog.author_name && <span>By {blog.author_name}</span>}
        </div>
        
        <h3 className="blog-card-title">{blog.title}</h3>
        <p className="blog-card-excerpt">{getExcerpt(blog.content)}</p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <div className="project-tags" style={{ margin: 0 }}>
            {tagsList.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="blog-tag-badge">{tag}</span>
            ))}
          </div>
          
          <Link to={`/blogs/${blog.id}`} className="blog-read-more">
            Read <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
