import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../../redux/post/postSlice';
import BlogCard from '../../components/BlogCard/BlogCard';
import Pagination from '../../components/Pagination/Pagination';
import SearchBar from '../../components/SearchBar/SearchBar';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Loader from '../../components/Loader/Loader';
import SEO from '../../components/SEO/SEO';

export default function Search() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const { items, page, pages, total, loading } = useSelector((s) => s.posts);
  const q = params.get('q') || '';
  const currentPage = Number(params.get('page')) || 1;

  useEffect(() => {
    if (q) dispatch(fetchPosts({ search: q, page: currentPage, limit: 9 }));
  }, [dispatch, q, currentPage]);

  return (
    <>
      <SEO title={q ? `Search: ${q}` : 'Search'} />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
      <h1>Search</h1>
      <SearchBar initial={q} onSearch={(v) => setParams(v ? { q: v } : {})} />

      {!q ? (
        <p className="muted">Type something to search the blog.</p>
      ) : loading ? (
        <Loader />
      ) : (
        <>
          <p className="muted">{total} result(s) for "{q}"</p>
          <div className="grid">{items.map((p) => <BlogCard key={p._id} post={p} />)}</div>
          <Pagination page={page} pages={pages} onChange={(n) => setParams({ q, page: String(n) })} />
        </>
      )}
    </>
  );
}
