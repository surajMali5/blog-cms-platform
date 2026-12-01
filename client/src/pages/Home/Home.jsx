import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../../redux/post/postSlice';
import { fetchCategories } from '../../redux/category/categorySlice';
import BlogCard from '../../components/BlogCard/BlogCard';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Loader from '../../components/Loader/Loader';
import SEO from '../../components/SEO/SEO';

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.posts);
  const categories = useSelector((s) => s.categories.items);

  useEffect(() => {
    dispatch(fetchPosts({ limit: 6 }));
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <>
      <SEO title="Home" description="Read the latest articles, tutorials and stories." />

      <section className="hero">
        <h1>Stories, ideas and tutorials worth reading</h1>
        <p>Fresh articles from our writers, organised by topic and easy to search.</p>
        <Link to="/blogs" className="btn btn-primary">Browse all posts</Link>
      </section>

      <section>
        <div className="section-head">
          <h2>Latest posts</h2>
          <Link to="/blogs">View all</Link>
        </div>
        {loading ? <Loader /> : items.length ? (
          <div className="grid">{items.map((p) => <BlogCard key={p._id} post={p} />)}</div>
        ) : (
          <p className="muted">No posts published yet.</p>
        )}
      </section>

      {categories.length > 0 && (
        <section>
          <div className="section-head">
            <h2>Categories</h2>
            <Link to="/categories">View all</Link>
          </div>
          <div className="grid">
            {categories.slice(0, 6).map((c) => <CategoryCard key={c._id} category={c} />)}
          </div>
        </section>
      )}
    </>
  );
}
