import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllComments, toggleComment, deleteComment } from '../../redux/comment/commentSlice';
import formatDate from '../../utils/formatDate';
import DeleteModal from '../../components/DeleteModal/DeleteModal';
import Loader from '../../components/Loader/Loader';

export default function Comments() {
  const dispatch = useDispatch();
  const { all, loading } = useSelector((s) => s.comments);
  const [target, setTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchAllComments());
  }, [dispatch]);

  const confirmDelete = async () => {
    await dispatch(deleteComment(target._id));
    setTarget(null);
  };

  if (loading && !all.length) return <Loader />;

  return (
    <>
      <h1>Comments</h1>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>User</th><th>Comment</th><th>Post</th><th>Date</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {all.map((c) => (
              <tr key={c._id}>
                <td>{c.user?.name || 'Deleted user'}</td>
                <td className="wrap">{c.content}</td>
                <td>{c.post ? <Link to={`/blogs/${c.post.slug}`}>{c.post.title}</Link> : '-'}</td>
                <td>{formatDate(c.createdAt)}</td>
                <td><span className={`badge ${c.approved ? 'published' : 'draft'}`}>{c.approved ? 'visible' : 'hidden'}</span></td>
                <td className="actions">
                  <button className="link-btn" onClick={() => dispatch(toggleComment(c._id))}>
                    {c.approved ? 'Hide' : 'Approve'}
                  </button>
                  <button className="link-btn danger" onClick={() => setTarget(c)}>Delete</button>
                </td>
              </tr>
            ))}
            {!all.length && <tr><td colSpan="6" className="muted">No comments yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <DeleteModal
        open={Boolean(target)}
        title="Delete comment"
        message="Delete this comment permanently?"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
