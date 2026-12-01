import { useState, useEffect } from "react";
import { Star, GitFork, ShieldCheck, Github } from "lucide-react";

interface ProjectAnalyticsProps {
  projectId: number;
  projectTitle: string;
  githubUrl?: string | null;
  ownershipLabel?: string;
}

interface LiveRepoStats {
  stars: number;
  forks: number;
  repoName?: string;
}

const repoStatsCache: Record<number, LiveRepoStats | null> = {};

export default function ProjectAnalytics({
  projectId,
  projectTitle,
  githubUrl,
  ownershipLabel,
}: ProjectAnalyticsProps) {
  const [liveStats, setLiveStats] = useState<LiveRepoStats | null>(() => {
    return projectId in repoStatsCache ? repoStatsCache[projectId] : null;
  });

  useEffect(() => {
    if (!githubUrl) return;
    if (projectId in repoStatsCache) {
      setLiveStats(repoStatsCache[projectId]);
      return;
    }

    let isMounted = true;

    async function fetchRepoStats() {
      try {
        let repoPath = "";
        if (githubUrl && githubUrl.includes("github.com/")) {
          const parts = githubUrl.replace(/^https?:\/\/github\.com\//, "").split("/").filter(Boolean);
          if (parts.length >= 2) {
            repoPath = `${parts[0]}/${parts[1]}`;
          } else if (parts.length === 1) {
            if (projectId === 4) repoPath = `${parts[0]}/Forge-Developer-Workspace`;
            else if (projectId === 5) repoPath = `${parts[0]}/electrica`;
          }
        }

        if (!repoPath) {
          repoStatsCache[projectId] = null;
          return;
        }

        const res = await fetch(`https://api.github.com/repos/${repoPath}`, {
          headers: { Accept: "application/vnd.github.v3+json" },
        });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && typeof data.stargazers_count === "number") {
            const parsed: LiveRepoStats = {
              stars: data.stargazers_count,
              forks: typeof data.forks_count === "number" ? data.forks_count : 0,
              repoName: data.name || repoPath.split("/")[1],
            };
            repoStatsCache[projectId] = parsed;
            setLiveStats(parsed);
            return;
          }
        }
        repoStatsCache[projectId] = null;
      } catch {
        repoStatsCache[projectId] = null;
      }
    }

    fetchRepoStats();
    return () => {
      isMounted = false;
    };
  }, [projectId, githubUrl]);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="py-2.5 border-t border-hairline flex items-center justify-between gap-3 text-xs font-mono tabular-nums text-muted"
      title={`${projectTitle} Status`}
    >
      <div className="flex items-center gap-1.5 min-w-0">
        {githubUrl ? (
          <Github size={13} className="text-muted shrink-0" />
        ) : (
          <ShieldCheck size={13} className="text-accent shrink-0" />
        )}
        <span className="truncate text-secondary">
          {liveStats?.repoName || ownershipLabel || (githubUrl ? "Public Repository" : "Private Production")}
        </span>
      </div>

      {liveStats ? (
        <div className="flex items-center gap-3 shrink-0 text-secondary">
          <span className="inline-flex items-center gap-1" title={`${liveStats.stars} GitHub Stars`}>
            <Star size={12} className="text-accent" />
            <span>{liveStats.stars}</span>
          </span>
          <span className="inline-flex items-center gap-1" title={`${liveStats.forks} GitHub Forks`}>
            <GitFork size={12} className="text-muted" />
            <span>{liveStats.forks}</span>
          </span>
        </div>
      ) : (
        <span className="text-[11px] text-muted shrink-0">
          {githubUrl ? "Source Available" : "Client NDA / Live"}
        </span>
      )}
    </div>
  );
}
