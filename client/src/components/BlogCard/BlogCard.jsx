import { Link } from 'react-router-dom';
import formatDate from '../../utils/formatDate';

export default function BlogCard({ post }) {
  return (
    <article className="card blog-card">
      <Link to={`/blogs/${post.slug}`} className="blog-cover">
        {post.coverImage ? (
          <img src={post.coverImage} alt={post.title} loading="lazy" />
        ) : (
          <div className="cover-placeholder">{post.title.charAt(0)}</div>
        )}
      </Link>
      <div className="blog-body">
        {post.category && (
          <Link to={`/blogs?category=${post.category.slug}`} className="badge">
            {post.category.name}
          </Link>
        )}
        <h3><Link to={`/blogs/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="meta">
          <span>{post.author?.name}</span>
          <span>{formatDate(post.createdAt)}</span>
          <span>{post.readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}
