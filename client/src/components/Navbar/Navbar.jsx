import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/auth/authSlice';
import useAuth from '../../hooks/useAuth';
import SearchBar from '../SearchBar/SearchBar';

export default function Navbar() {
  const { user, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const handleLogout = () => {
    dispatch(logout());
    close();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>Blog<span>CMS</span></Link>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/blogs" onClick={close}>Blogs</NavLink>
          <NavLink to="/categories" onClick={close}>Categories</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>

          <SearchBar
            placeholder="Search..."
            onSearch={(q) => {
              close();
              if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
            }}
          />

          {user ? (
            <>
              {isAdmin && <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>}
              <NavLink to="/profile" onClick={close}>{user.name.split(' ')[0]}</NavLink>
              <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Login</NavLink>
              <Link to="/register" className="btn btn-primary" onClick={close}>Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
