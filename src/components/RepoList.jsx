function RepoList({ repos }) {
  return (
    <div className="w-full">
      <h3 className="text-lg font-bold text-gray-700 mb-4">
        Top Repositories
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-xl border border-gray-100 p-5 shadow-sm
                       hover:shadow-md hover:border-indigo-200 hover:-translate-y-0.5
                       transition-all duration-200 group"
          >
            {/* Repo Name */}
            <h4 className="text-base font-semibold text-indigo-600 group-hover:text-indigo-700
                           truncate mb-2">
              {repo.name}
            </h4>

            {/* Star Count & Language */}
            <div className="flex items-center gap-3">
              {/* Stars */}
              <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0
                           00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0
                           00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0
                           00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0
                           00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0
                           00.951-.69l1.07-3.292z" />
                </svg>
                {repo.stargazers_count.toLocaleString()}
              </span>

              {/* Language Badge */}
              {repo.language && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium
                                 bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                  {repo.language}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default RepoList;
