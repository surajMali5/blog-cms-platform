import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategory, updateCategory } from '../../redux/category/categorySlice';
import Loader from '../../components/Loader/Loader';
import CategoryForm from './CategoryForm';

export default function EditCategory() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current = useSelector((s) => s.categories.current);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchCategory(id));
  }, [dispatch, id]);

  const handleSubmit = async (body) => {
    setSubmitting(true);
    setError('');
    const res = await dispatch(updateCategory({ id, body }));
    setSubmitting(false);
    if (updateCategory.fulfilled.match(res)) navigate('/dashboard/categories');
    else setError(res.payload);
  };

  if (!current || current._id !== id) return <Loader />;

  return (
    <>
      <h1>Edit category</h1>
      <CategoryForm initial={current} onSubmit={handleSubmit} submitting={submitting} error={error} submitLabel="Update" />
    </>
  );
}
