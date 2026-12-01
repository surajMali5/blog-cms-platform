import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/blogs?category=${category.slug}`} className="card category-card">
      <h3>{category.name}</h3>
      <p>{category.description || 'Explore posts in this category.'}</p>
      <span className="badge">{category.postCount ?? 0} posts</span>
    </Link>
  );
}
