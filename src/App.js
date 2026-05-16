import './App.css';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';

// Dummy user data
const dummyUser = {
  avatar_url: 'https://avatars.githubusercontent.com/u/9919',
  name: 'GitHub',
  login: 'github',
  bio: 'How people build software.',
  followers: 20000,
  public_repos: 400,
  html_url: 'https://github.com/github',
};

// Dummy repos data
const dummyRepos = [
  {
    id: 1,
    name: 'repo-one',
    stargazers_count: 120,
    language: 'JavaScript',
    html_url: '#',
  },
  {
    id: 2,
    name: 'repo-two',
    stargazers_count: 85,
    language: 'Python',
    html_url: '#',
  },
  {
    id: 3,
    name: 'repo-three',
    stargazers_count: 240,
    language: 'TypeScript',
    html_url: '#',
  },
];

function App() {
  const handleSearch = (username) => {
    console.log('Searching for:', username);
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

        {/* Profile Card */}
        <ProfileCard user={dummyUser} />

        {/* Repo List */}
        <RepoList repos={dummyRepos} />
      </div>
    </div>
  );
}

export default App;
