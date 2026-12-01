import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStats } from '../redux/post/postSlice';
import formatDate from '../utils/formatDate';
import Loader from '../components/Loader/Loader';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  if (loading && !stats) return <Loader />;
  if (!stats) return null;

  const cards = [
    ['Posts', stats.totals.posts],
    ['Published', stats.totals.published],
    ['Drafts', stats.totals.drafts],
    ['Categories', stats.totals.categories],
    ['Users', stats.totals.users],
    ['Comments', stats.totals.comments],
    ['Total views', stats.totals.views],
  ];

  return (
    <>
      <div className="section-head">
        <h1>Overview</h1>
        <Link to="/dashboard/posts/create" className="btn btn-primary">New post</Link>
      </div>

      <div className="stat-grid">
        {cards.map(([label, value]) => (
          <div className="card stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <h2>Recent posts</h2>
      <table className="table">
        <thead>
          <tr><th>Title</th><th>Status</th><th>Created</th></tr>
        </thead>
        <tbody>
          {stats.recent.map((p) => (
            <tr key={p._id}>
              <td><Link to={`/dashboard/posts/edit/${p._id}`}>{p.title}</Link></td>
              <td><span className={`badge ${p.status}`}>{p.status}</span></td>
              <td>{formatDate(p.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
