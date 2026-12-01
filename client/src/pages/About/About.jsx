import SEO from '../../components/SEO/SEO';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

export default function About() {
  return (
    <>
      <SEO title="About" description="Learn more about BlogCMS." />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
      <h1>About BlogCMS</h1>
      <div className="content">
        <p>
          BlogCMS is a full stack publishing platform built with MongoDB, Express, React and Node.
          It includes a rich text editor, categories, comments, image uploads and an admin
          dashboard with analytics.
        </p>
        <p>
          Our goal is to give writers a calm place to publish and readers a fast, clean place to
          discover great content.
        </p>
      </div>
    </>
  );
}
