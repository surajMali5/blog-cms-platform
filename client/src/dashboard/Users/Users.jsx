import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api, { getError } from '../../services/axios';
import formatDate from '../../utils/formatDate';
import DeleteModal from '../../components/DeleteModal/DeleteModal';
import Loader from '../../components/Loader/Loader';

export default function Users() {
  const me = useSelector((s) => s.auth.user);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [target, setTarget] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (e) {
      setError(getError(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    setError('');
    try {
      const { data } = await api.put(`/users/${id}/role`, { role });
      setUsers((list) => list.map((u) => (u._id === id ? data : u)));
    } catch (e) {
      setError(getError(e));
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/users/${target._id}`);
      setUsers((list) => list.filter((u) => u._id !== target._id));
    } catch (e) {
      setError(getError(e));
    }
    setTarget(null);
  };

  if (loading) return <Loader />;

  return (
    <>
      <h1>Users</h1>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th /></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <select value={u.role} disabled={u._id === me?._id} onChange={(e) => changeRole(u._id, e.target.value)}>
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td>{formatDate(u.createdAt)}</td>
                <td className="actions">
                  {u._id !== me?._id && <button className="link-btn danger" onClick={() => setTarget(u)}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteModal
        open={Boolean(target)}
        title="Delete user"
        message={`Delete ${target?.name} and their comments?`}
        onConfirm={remove}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
