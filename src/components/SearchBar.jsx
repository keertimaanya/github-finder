import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex gap-3">
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="flex-1 px-5 py-3 rounded-xl border border-gray-200 bg-white
                   text-gray-800 text-base placeholder-gray-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                   shadow-sm transition-all duration-200"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl
                   hover:bg-indigo-700 active:scale-95
                   shadow-md hover:shadow-lg
                   transition-all duration-200 whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
