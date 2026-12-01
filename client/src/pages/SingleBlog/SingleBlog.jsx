import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import DOMPurify from 'dompurify';
import { fetchPost, fetchRelated, clearCurrent } from '../../redux/post/postSlice';
import { fetchPostComments, addComment, deleteComment, clearPostComments } from '../../redux/comment/commentSlice';
import useAuth from '../../hooks/useAuth';
import formatDate from '../../utils/formatDate';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import RelatedPosts from '../../components/RelatedPosts/RelatedPosts';
import Loader from '../../components/Loader/Loader';
import SEO from '../../components/SEO/SEO';
import NotFound from '../NotFound/NotFound';

export default function SingleBlog() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { current: post, related, loading, error } = useSelector((s) => s.posts);
  const comments = useSelector((s) => s.comments.postComments);
  const { user, isAdmin } = useAuth();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    dispatch(clearCurrent());
    dispatch(clearPostComments());
    dispatch(fetchPost(slug));
    dispatch(fetchRelated(slug));
    window.scrollTo({ top: 0 });
  }, [dispatch, slug]);

  useEffect(() => {
    if (post?._id && post.slug === slug) dispatch(fetchPostComments(post._id));
  }, [dispatch, post?._id, post?.slug, slug]);

  const submitComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    await dispatch(addComment({ postId: post._id, content: text }));
    setText('');
    setSending(false);
  };

  if (loading && !post) return <Loader />;
  if (error && !post) return <NotFound />;
  if (!post || post.slug !== slug) return <Loader />;

  return (
    <article className="single">
      <SEO title={post.title} description={post.excerpt} image={post.coverImage} type="article" />
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Blogs', to: '/blogs' },
          { label: post.title },
        ]}
      />

      {post.category && (
        <Link to={`/blogs?category=${post.category.slug}`} className="badge">{post.category.name}</Link>
      )}
      <h1>{post.title}</h1>
      <div className="meta">
        <span>By {post.author?.name}</span>
        <span>{formatDate(post.createdAt)}</span>
        <span>{post.readingTime} min read</span>
        <span>{post.views} views</span>
      </div>

      {post.coverImage && <img className="single-cover" src={post.coverImage} alt={post.title} />}

      <div className="content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />

      {post.tags?.length > 0 && (
        <div className="tags">
          {post.tags.map((t) => <Link key={t} to={`/blogs?search=${t}`} className="tag">#{t}</Link>)}
        </div>
      )}

      <section className="comments">
        <h2>Comments ({comments.length})</h2>
        {user ? (
          <form onSubmit={submitComment} className="comment-form">
            <textarea
              rows="3"
              value={text}
              maxLength={1000}
              onChange={(e) => setText(e.target.value)}
              placeholder="Share your thoughts..."
            />
            <button className="btn btn-primary" disabled={sending}>
              {sending ? 'Posting...' : 'Post comment'}
            </button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">Log in</Link> to join the discussion.</p>
        )}

        {comments.map((c) => (
          <div key={c._id} className="comment">
            <div className="comment-head">
              <strong>{c.user?.name}</strong>
              <small>{formatDate(c.createdAt, true)}</small>
              {(isAdmin || c.user?._id === user?._id) && (
                <button className="link-btn" onClick={() => dispatch(deleteComment(c._id))}>Delete</button>
              )}
            </div>
            <p>{c.content}</p>
          </div>
        ))}
      </section>

      <RelatedPosts posts={related} />
    </article>
  );
}
