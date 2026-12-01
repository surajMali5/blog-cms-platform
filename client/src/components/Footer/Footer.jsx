import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>BlogCMS</strong>
          <p>A simple, fast MERN powered publishing platform.</p>
        </div>
        <div className="footer-links">
          <Link to="/blogs">Blogs</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <small>&copy; {new Date().getFullYear()} BlogCMS. All rights reserved.</small>
      </div>
    </footer>
  );
}
