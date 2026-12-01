import { useEffect, useState } from 'react';

export default function SearchBar({ initial = '', onSearch, placeholder = 'Search posts...' }) {
  const [value, setValue] = useState(initial);

  useEffect(() => setValue(initial), [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="searchbar" onSubmit={submit}>
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  );
}
