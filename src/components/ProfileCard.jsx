function ProfileCard({ user }) {
  return (
    <div className="w-full bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-4
                    border border-gray-100 transition-shadow duration-300 hover:shadow-xl">
      {/* Avatar */}
      <img
        src={user.avatar_url}
        alt={user.name}
        className="w-28 h-28 rounded-full border-4 border-indigo-100 shadow-md object-cover"
      />

      {/* Name & Username */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-indigo-500 font-medium">@{user.login}</p>
      </div>

      {/* Bio */}
      {user.bio && (
        <p className="text-gray-500 text-center text-sm leading-relaxed max-w-xs">
          {user.bio}
        </p>
      )}

      {/* Stats */}
      <div className="flex gap-8 mt-2">
        <div className="text-center">
          <p className="text-xl font-bold text-gray-800">
            {user.followers.toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
            Followers
          </p>
        </div>
        <div className="w-px bg-gray-200"></div>
        <div className="text-center">
          <p className="text-xl font-bold text-gray-800">
            {user.public_repos.toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
            Repos
          </p>
        </div>
      </div>

      {/* View on GitHub */}
      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white
                   text-sm font-semibold rounded-xl
                   hover:bg-gray-800 active:scale-95
                   shadow-md hover:shadow-lg
                   transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
                   0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
                   -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66
                   .07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15
                   -.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0
                   1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56
                   .82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07
                   -.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
        View on GitHub
      </a>
    </div>
  );
}

export default ProfileCard;
