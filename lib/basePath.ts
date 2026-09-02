// Served from https://<user>.github.io/<repo>/ (no custom domain), so
// paths need the repo name prefixed when built in GitHub Actions.
const REPO_NAME = "mana-atelier";

export const BASE_PATH =
  process.env.GITHUB_ACTIONS === "true" ? `/${REPO_NAME}` : "";

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`;
}
