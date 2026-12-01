import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createPost } from '../../redux/post/postSlice';
import PostForm from './PostForm';

export default function CreatePost() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (body) => {
    setSubmitting(true);
    setError('');
    const res = await dispatch(createPost(body));
    setSubmitting(false);
    if (createPost.fulfilled.match(res)) navigate('/dashboard/posts');
    else setError(res.payload);
  };

  return (
    <>
      <h1>Create post</h1>
      <PostForm onSubmit={handleSubmit} submitting={submitting} error={error} submitLabel="Publish post" />
    </>
  );
}
