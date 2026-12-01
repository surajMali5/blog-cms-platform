import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, deleteCategory } from '../../redux/category/categorySlice';
import DeleteModal from '../../components/DeleteModal/DeleteModal';
import Loader from '../../components/Loader/Loader';

export default function CategoryList() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.categories);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const confirmDelete = async () => {
    setBusy(true);
    setError('');
    const res = await dispatch(deleteCategory(target._id));
    if (deleteCategory.rejected.match(res)) setError(res.payload);
    setBusy(false);
    setTarget(null);
  };

  return (
    <>
      <div className="section-head">
        <h1>Categories</h1>
        <Link to="/dashboard/categories/create" className="btn btn-primary">New category</Link>
      </div>
      {error && <p className="error">{error}</p>}

      {loading && !items.length ? <Loader /> : (
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Slug</th><th>Posts</th><th /></tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.slug}</td>
                <td>{c.postCount}</td>
                <td className="actions">
                  <Link to={`/dashboard/categories/edit/${c._id}`}>Edit</Link>
                  <button className="link-btn danger" onClick={() => setTarget(c)}>Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="4" className="muted">No categories yet.</td></tr>}
          </tbody>
        </table>
      )}

      <DeleteModal
        open={Boolean(target)}
        busy={busy}
        title="Delete category"
        message={`Delete the category "${target?.name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
