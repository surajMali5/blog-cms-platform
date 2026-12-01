import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createCategory } from '../../redux/category/categorySlice';
import CategoryForm from './CategoryForm';

export default function CreateCategory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (body) => {
    setSubmitting(true);
    setError('');
    const res = await dispatch(createCategory(body));
    setSubmitting(false);
    if (createCategory.fulfilled.match(res)) navigate('/dashboard/categories');
    else setError(res.payload);
  };

  return (
    <>
      <h1>Create category</h1>
      <CategoryForm onSubmit={handleSubmit} submitting={submitting} error={error} submitLabel="Create" />
    </>
  );
}
