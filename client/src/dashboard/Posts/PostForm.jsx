import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { fetchCategories } from '../../redux/category/categorySlice';
import ImageUploader from '../../components/ImageUploader/ImageUploader';
import calculateReadingTime from '../../utils/calculateReadingTime';

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
};

export default function PostForm({ initial, onSubmit, submitting, error, submitLabel = 'Save post' }) {
  const dispatch = useDispatch();
  const categories = useSelector((s) => s.categories.items);
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    category: '',
    tags: '',
    status: 'published',
    coverImage: '',
    content: '',
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || '',
        excerpt: initial.excerpt || '',
        category: initial.category?._id || initial.category || '',
        tags: (initial.tags || []).join(', '),
        status: initial.status || 'published',
        coverImage: initial.coverImage || '',
        content: initial.content || '',
      });
    }
  }, [initial]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={submit}>
      {error && <p className="error">{error}</p>}

      <label>Title</label>
      <input name="title" value={form.title} onChange={change} required />

      <div className="row">
        <div>
          <label>Category</label>
          <select name="category" value={form.category} onChange={change} required>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label>Status</label>
          <select name="status" value={form.status} onChange={change}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <label>Tags (comma separated)</label>
      <input name="tags" value={form.tags} onChange={change} placeholder="react, node, tips" />

      <label>Excerpt</label>
      <textarea name="excerpt" rows="2" maxLength={300} value={form.excerpt} onChange={change} placeholder="Short summary (auto generated if empty)" />

      <ImageUploader label="Cover image" value={form.coverImage} onChange={(url) => setForm({ ...form, coverImage: url })} />

      <label>Content <small className="muted">({calculateReadingTime(form.content)} min read)</small></label>
      <ReactQuill theme="snow" value={form.content} onChange={(v) => setForm((f) => ({ ...f, content: v }))} modules={modules} />

      <button className="btn btn-primary" disabled={submitting}>{submitting ? 'Saving...' : submitLabel}</button>
    </form>
  );
}
