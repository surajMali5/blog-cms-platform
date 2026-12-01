import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/posts', label: 'All Posts' },
  { to: '/dashboard/posts/create', label: 'New Post' },
  { to: '/dashboard/categories', label: 'Categories' },
  { to: '/dashboard/users', label: 'Users' },
  { to: '/dashboard/comments', label: 'Comments' },
  { to: '/dashboard/analytics', label: 'Analytics' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Admin Panel</h3>
      <nav>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
        ))}
        <NavLink to="/" className="back-link">Back to site</NavLink>
      </nav>
    </aside>
  );
}
