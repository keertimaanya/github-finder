import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import { getUser, getRepos } from './services/github';

function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);

    try {
      const userData = await getUser(username);

      if (userData.message === 'Not Found') {
        setError('User not found');
        setLoading(false);
        return;
      }

      const reposData = await getRepos(username);

      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-[700px] mx-auto flex flex-col items-center gap-8">
        {/* Title */}
        <div className="text-center mb-2">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            GitHub Profile Finder
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Search for any GitHub user and explore their profile
          </p>
        </div>

        {/* Search */}
        <SearchBar onSearch={handleSearch} />

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center gap-3 py-12">
            <svg
              className="animate-spin h-8 w-8 text-indigo-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12" cy="12" r="10"
                stroke="currentColor" strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962
                   7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-gray-400 text-sm font-medium">Searching...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="w-full bg-red-50 border border-red-200 rounded-xl px-6 py-4
                          text-red-600 text-sm font-medium text-center">
            {error}
          </div>
        )}

        {/* Results */}
        {!loading && !error && user && (
          <>
            <ProfileCard user={user} />
            {repos.length > 0 && <RepoList repos={repos} />}
          </>
        )}

        {/* Default State */}
        {!loading && !error && !user && (
          <div className="flex flex-col items-center gap-3 py-16 text-gray-300">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <p className="text-sm font-medium">Search for a GitHub user</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
