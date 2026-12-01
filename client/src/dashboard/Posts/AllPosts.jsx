import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchManagePosts, deletePost } from '../../redux/post/postSlice';
import usePagination from '../../hooks/usePagination';
import formatDate from '../../utils/formatDate';
import Pagination from '../../components/Pagination/Pagination';
import SearchBar from '../../components/SearchBar/SearchBar';
import DeleteModal from '../../components/DeleteModal/DeleteModal';
import Loader from '../../components/Loader/Loader';

export default function AllPosts() {
  const dispatch = useDispatch();
  const { items, pages, loading } = useSelector((s) => s.posts);
  const { page, setPage, reset } = usePagination();
  const [search, setSearch] = useState('');
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dispatch(fetchManagePosts({ page, search, limit: 10 }));
  }, [dispatch, page, search]);

  const confirmDelete = async () => {
    setBusy(true);
    await dispatch(deletePost(target._id));
    setBusy(false);
    setTarget(null);
  };

  return (
    <>
      <div className="section-head">
        <h1>All posts</h1>
        <Link to="/dashboard/posts/create" className="btn btn-primary">New post</Link>
      </div>

      <SearchBar placeholder="Search posts..." initial={search} onSearch={(q) => { setSearch(q); reset(); }} />

      {loading ? <Loader /> : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Title</th><th>Category</th><th>Status</th><th>Views</th><th>Date</th><th /></tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p._id}>
                  <td>{p.title}</td>
                  <td>{p.category?.name || '-'}</td>
                  <td><span className={`badge ${p.status}`}>{p.status}</span></td>
                  <td>{p.views}</td>
                  <td>{formatDate(p.createdAt)}</td>
                  <td className="actions">
                    <Link to={`/blogs/${p.slug}`} target="_blank">View</Link>
                    <Link to={`/dashboard/posts/edit/${p._id}`}>Edit</Link>
                    <button className="link-btn danger" onClick={() => setTarget(p)}>Delete</button>
                  </td>
                </tr>
              ))}
              {!items.length && <tr><td colSpan="6" className="muted">No posts found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={page} pages={pages} onChange={setPage} />

      <DeleteModal
        open={Boolean(target)}
        busy={busy}
        title="Delete post"
        message={`Delete "${target?.title}" and all of its comments?`}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
