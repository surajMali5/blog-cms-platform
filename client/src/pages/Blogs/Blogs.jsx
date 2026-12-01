import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../../redux/post/postSlice';
import { fetchCategories } from '../../redux/category/categorySlice';
import BlogCard from '../../components/BlogCard/BlogCard';
import Pagination from '../../components/Pagination/Pagination';
import SearchBar from '../../components/SearchBar/SearchBar';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Loader from '../../components/Loader/Loader';
import SEO from '../../components/SEO/SEO';

export default function Blogs() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const { items, page, pages, loading } = useSelector((s) => s.posts);
  const categories = useSelector((s) => s.categories.items);

  const currentPage = Number(params.get('page')) || 1;
  const category = params.get('category') || '';
  const search = params.get('search') || '';

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchPosts({ page: currentPage, category, search, limit: 9 }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dispatch, currentPage, category, search]);

  const update = (next) => {
    const merged = Object.fromEntries(params.entries());
    Object.entries(next).forEach(([k, v]) => (v ? (merged[k] = v) : delete merged[k]));
    setParams(merged);
  };

  return (
    <>
      <SEO title="Blogs" description="Browse all published articles." />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Blogs' }]} />
      <h1>All blogs</h1>

      <div className="filters">
        <SearchBar initial={search} onSearch={(q) => update({ search: q, page: '' })} />
        <select value={category} onChange={(e) => update({ category: e.target.value, page: '' })}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c._id} value={c.slug}>{c.name}</option>)}
        </select>
      </div>

      {loading ? <Loader /> : items.length ? (
        <div className="grid">{items.map((p) => <BlogCard key={p._id} post={p} />)}</div>
      ) : (
        <p className="muted">No posts found.</p>
      )}

      <Pagination page={page} pages={pages} onChange={(n) => update({ page: n > 1 ? String(n) : '' })} />
    </>
  );
}
