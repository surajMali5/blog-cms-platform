import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostById, updatePost } from '../../redux/post/postSlice';
import Loader from '../../components/Loader/Loader';
import PostForm from './PostForm';

export default function EditPost() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, loading } = useSelector((s) => s.posts);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  const handleSubmit = async (body) => {
    setSubmitting(true);
    setError('');
    const res = await dispatch(updatePost({ id, body }));
    setSubmitting(false);
    if (updatePost.fulfilled.match(res)) navigate('/dashboard/posts');
    else setError(res.payload);
  };

  if (loading || !current || current._id !== id) return <Loader />;

  return (
    <>
      <h1>Edit post</h1>
      <PostForm initial={current} onSubmit={handleSubmit} submitting={submitting} error={error} submitLabel="Update post" />
    </>
  );
}
