import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ExternalLink,
  GitFork,
  Github,
  Loader2,
  RefreshCw,
  Star,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

interface GitHubActivity {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
}

interface GitHubData {
  configured: boolean;
  message?: string;
  error?: string;
  profile?: {
    login: string;
    name: string | null;
    avatarUrl: string;
    htmlUrl: string;
    bio: string | null;
    publicRepos: number;
    followers: number;
    following: number;
  };
  stats?: {
    totalStars: number;
    totalForks: number;
    publicRepos: number;
  };
  languages?: { name: string; count: number }[];
  repositories?: GitHubRepo[];
  recentActivity?: GitHubActivity[];
}

export const GitHubSection: React.FC = () => {
  const [usernameInput, setUsernameInput] = useState(
    portfolioConfig.links.githubUsername || ''
  );

  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchGitHub = async (targetUser?: string) => {
    setLoading(true);

    try {
      const username = (
        targetUser ||
        usernameInput ||
        portfolioConfig.links.githubUsername
      ).trim();

      if (!username) {
        throw new Error('GitHub username is required.');
      }

      const [profileResponse, repositoriesResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            username
          )}/repos?sort=updated&per_page=6&type=owner`
        ),
      ]);

      if (!profileResponse.ok || !repositoriesResponse.ok) {
        throw new Error('GitHub data could not be loaded.');
      }

      const profileJson = await profileResponse.json();
      const repositoriesJson = await repositoriesResponse.json();

      const repositories: GitHubRepo[] = repositoriesJson.map(
        (repo: any) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
          htmlUrl: repo.html_url,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          updatedAt: repo.updated_at,
        })
      );

      const languageCount: Record<string, number> = {};

      repositories.forEach((repo) => {
        if (repo.language) {
          languageCount[repo.language] =
            (languageCount[repo.language] || 0) + 1;
        }
      });

      setData({
        configured: true,

        profile: {
          login: profileJson.login,
          name: profileJson.name,
          avatarUrl: profileJson.avatar_url,
          htmlUrl: profileJson.html_url,
          bio: profileJson.bio,
          publicRepos: profileJson.public_repos,
          followers: profileJson.followers,
          following: profileJson.following,
        },

        stats: {
          publicRepos: profileJson.public_repos,
          totalStars: repositories.reduce(
            (total, repo) => total + repo.stars,
            0
          ),
          totalForks: repositories.reduce(
            (total, repo) => total + repo.forks,
            0
          ),
        },

        languages: Object.entries(languageCount).map(([name, count]) => ({
          name,
          count,
        })),

        repositories,
        recentActivity: [],
      });
    } catch {
      setData({
        configured: true,
        error: 'Unable to fetch GitHub repository data right now.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHub();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!usernameInput.trim()) return;

    fetchGitHub(usernameInput);
  };

  return (
    <section
      id="github"
      className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
              GitHub
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
              Repositories &amp; recent code activity.
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <label htmlFor="github-username-input" className="sr-only">
              GitHub username
            </label>

            <input
              id="github-username-input"
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter GitHub username"
              className="flex-1 md:w-56 px-3.5 py-2 text-sm rounded-xl border border-black/12 dark:border-white/14 bg-white dark:bg-[#13131A] text-[#141418] dark:text-[#F4F3F0] placeholder:text-[#787887] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF]"
            />

            <button
              type="submit"
              disabled={loading || !usernameInput.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-[#6D54D6] text-white hover:bg-[#5B42C4] dark:bg-[#B8A9FF] dark:text-[#0B0B0F] dark:hover:bg-[#CFC4FF] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}

              <span>Load GitHub</span>
            </button>
          </form>
        </motion.div>

        {loading && (
          <div className="p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] flex items-center gap-3 text-sm text-[#52525E] dark:text-[#A4A3B3]">
            <Loader2 className="w-4 h-4 animate-spin text-[#6D54D6] dark:text-[#B8A9FF]" />
            <span>Loading GitHub profile...</span>
          </div>
        )}

        {!loading && data && !data.configured && (
          <div className="p-6 sm:p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] flex items-center justify-center shrink-0">
                <Github className="w-5 h-5 text-[#6D54D6] dark:text-[#B8A9FF]" />
              </div>

              <div>
                <h3 className="font-display font-semibold text-base text-[#141418] dark:text-[#F4F3F0] mb-1">
                  GitHub Username Not Configured
                </h3>

                <p className="text-sm text-[#52525E] dark:text-[#A4A3B3] max-w-2xl leading-relaxed">
                  {data.message}
                </p>
              </div>
            </div>
          </div>
        )}

        {!loading && data?.configured && data.error && (
          <div className="p-6 rounded-2xl border border-red-500/30 bg-red-500/5 text-sm text-red-600 dark:text-red-300">
            {data.error}
          </div>
        )}

        {!loading && data?.configured && data.profile && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={data.profile.avatarUrl}
                  alt={`${data.profile.login} avatar`}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover border border-black/10 dark:border-white/12"
                />

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-lg text-[#141418] dark:text-[#F4F3F0]">
                      {data.profile.name || data.profile.login}
                    </h3>

                    <span className="text-xs font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
                      @{data.profile.login}
                    </span>
                  </div>

                  {data.profile.bio && (
                    <p className="text-sm text-[#52525E] dark:text-[#A4A3B3] mt-0.5 max-w-xl">
                      {data.profile.bio}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                    Public Repos
                  </div>
                  <div className="text-xl font-display font-bold tabular-nums text-[#141418] dark:text-[#F4F3F0]">
                    {data.stats?.publicRepos ?? 0}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                    Total Stars
                  </div>
                  <div className="text-xl font-display font-bold tabular-nums text-[#141418] dark:text-[#F4F3F0]">
                    {data.stats?.totalStars ?? 0}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                    Total Forks
                  </div>
                  <div className="text-xl font-display font-bold tabular-nums text-[#141418] dark:text-[#F4F3F0]">
                    {data.stats?.totalForks ?? 0}
                  </div>
                </div>

                <a
                  href={data.profile.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
                >
                  <span>View Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(data.repositories ?? []).slice(0, 6).map((repo, idx) => (
                  <motion.a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -2 }}
                    className="group p-5 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors flex flex-col justify-between gap-4 shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display font-semibold text-sm text-[#141418] dark:text-[#F4F3F0] truncate group-hover:text-[#6D54D6] dark:group-hover:text-[#B8A9FF] transition-colors">
                          {repo.name}
                        </h4>

                        <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#6B6B7A] dark:text-[#9190A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      <p className="text-xs text-[#52525E] dark:text-[#A4A3B3] mt-2 line-clamp-2 leading-relaxed">
                        {repo.description ||
                          'No repository description provided.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B6B7A] dark:text-[#9190A3] pt-3 border-t border-black/6 dark:border-white/8">
                      <span>{repo.language || 'Code'}</span>

                      <div className="flex items-center gap-3 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {repo.stars}
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3 h-3" />
                          {repo.forks}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="p-5 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]">
                  <h4 className="font-display font-semibold text-sm text-[#141418] dark:text-[#F4F3F0] mb-3">
                    Languages
                  </h4>

                  {data.languages && data.languages.length > 0 ? (
                    <div className="space-y-2 text-xs">
                      {data.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="flex items-center justify-between"
                        >
                          <span className="text-[#3E3E48] dark:text-[#C5C4D1]">
                            {lang.name}
                          </span>

                          <span className="font-mono tabular-nums text-[#6D54D6] dark:text-[#B8A9FF]">
                            {lang.count} repos
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                      No language info found.
                    </p>
                  )}
                </div>

                <div className="p-5 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]">
                  <div className="flex items-center gap-2 mb-3">
                    <Activity className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />

                    <h4 className="font-display font-semibold text-sm text-[#141418] dark:text-[#F4F3F0]">
                      Recent Activity
                    </h4>
                  </div>

                  {data.recentActivity &&
                  data.recentActivity.length > 0 ? (
                    <ul className="space-y-2.5 text-xs">
                      {data.recentActivity.map((evt) => (
                        <li
                          key={evt.id}
                          className="pb-2 border-b last:border-b-0 border-black/6 dark:border-white/8"
                        >
                          <div className="font-medium text-[#141418] dark:text-[#F4F3F0]">
                            {evt.type} · {evt.repoName}
                          </div>

                          <div className="text-[#6B6B7A] dark:text-[#9190A3] mt-0.5 tabular-nums">
                            {new Date(evt.createdAt).toLocaleDateString()}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                      No recent public activity events.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};