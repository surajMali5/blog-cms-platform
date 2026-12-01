import { useRef, useState } from 'react';
import api, { getError } from '../../services/axios';

export default function ImageUploader({ value, onChange, label = 'Image' }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const form = new FormData();
      form.append('image', file);
      const { data } = await api.post('/posts/upload', form);
      onChange(data.url);
    } catch (err) {
      setError(getError(err));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="uploader">
      <label>{label}</label>
      {value && <img src={value} alt="Preview" className="uploader-preview" />}
      <div className="uploader-actions">
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} hidden />
        <button type="button" className="btn btn-outline" disabled={uploading} onClick={() => inputRef.current?.click()}>
          {uploading ? 'Uploading...' : value ? 'Change image' : 'Upload image'}
        </button>
        {value && (
          <button type="button" className="btn btn-ghost" onClick={() => onChange('')}>Remove</button>
        )}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
