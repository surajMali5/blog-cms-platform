import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { fetchStats } from '../../redux/post/postSlice';
import Loader from '../../components/Loader/Loader';

export default function Analytics() {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  if (loading && !stats) return <Loader />;
  if (!stats) return null;

  const top = stats.topPosts.map((p) => ({
    name: p.title.length > 22 ? `${p.title.slice(0, 22)}...` : p.title,
    views: p.views,
  }));

  return (
    <>
      <h1>Analytics</h1>
      <p className="muted">Total views across all posts: <strong>{stats.totals.views}</strong></p>

      <div className="chart-grid">
        <div className="card chart">
          <h3>Posts per category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stats.perCategory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart">
          <h3>Top posts by views</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={top}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="views" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
