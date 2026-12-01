import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../redux/category/categorySlice';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Loader from '../../components/Loader/Loader';
import SEO from '../../components/SEO/SEO';

export default function Categories() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <>
      <SEO title="Categories" description="Browse posts by topic." />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />
      <h1>Categories</h1>
      {loading ? <Loader /> : items.length ? (
        <div className="grid">{items.map((c) => <CategoryCard key={c._id} category={c} />)}</div>
      ) : (
        <p className="muted">No categories yet.</p>
      )}
    </>
  );
}
