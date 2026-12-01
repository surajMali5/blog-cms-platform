import { Link } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';

export default function NotFound() {
  return (
    <div className="center-block">
      <SEO title="Page not found" />
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
