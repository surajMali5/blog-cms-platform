import BlogCard from '../BlogCard/BlogCard';

export default function RelatedPosts({ posts = [] }) {
  if (!posts.length) return null;
  return (
    <section className="related">
      <h2>Related posts</h2>
      <div className="grid">
        {posts.map((p) => <BlogCard key={p._id} post={p} />)}
      </div>
    </section>
  );
}
