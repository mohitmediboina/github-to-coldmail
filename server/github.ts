import { Octokit } from "@octokit/rest";

let connectionSettings: any;

async function getAccessToken() {
  if (
    connectionSettings &&
    connectionSettings.settings.expires_at &&
    new Date(connectionSettings.settings.expires_at).getTime() > Date.now()
  ) {
    return connectionSettings.settings.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? "repl " + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
      ? "depl " + process.env.WEB_REPL_RENEWAL
      : null;

  if (!xReplitToken) {
    throw new Error("X_REPLIT_TOKEN not found for repl/depl");
  }

  connectionSettings = await fetch(
    "https://" +
      hostname +
      "/api/v2/connection?include_secrets=true&connector_names=github",
    {
      headers: {
        Accept: "application/json",
        X_REPLIT_TOKEN: xReplitToken,
      },
    },
  )
    .then((res) => res.json())
    .then((data) => data.items?.[0]);

  const accessToken =
    connectionSettings?.settings?.access_token ||
    connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error("GitHub not connected");
  }
  return accessToken;
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
// Always call this function again to get a fresh client.
export async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  fullName: string;
}

// Fetch all user repositories
export async function fetchAllRepos(): Promise<GitHubRepo[]> {
  try {
    const octokit = await getUncachableGitHubClient();

    // Get authenticated user
    const { data: user } = await octokit.users.getAuthenticated();

    // Fetch all repos for the user
    const { data: repos } = await octokit.repos.listForAuthenticatedUser({
      per_page: 100,
      sort: "updated",
      direction: "desc",
    });

    return repos.map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      fullName: repo.full_name,
    }));
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    throw new Error("Failed to fetch GitHub repositories");
  }
}

// Fetch README content for a specific repository
export async function fetchRepoReadme(
  owner: string,
  repo: string,
): Promise<string> {
  try {
    const octokit = await getUncachableGitHubClient();

    const { data } = await octokit.repos.getReadme({
      owner,
      repo,
    });

    // Decode base64 content
    const content = Buffer.from(data.content, "base64").toString("utf-8");
    return content;
  } catch (error) {
    console.error(`Error fetching README for ${owner}/${repo}:`, error);
    return "No README available";
  }
}
