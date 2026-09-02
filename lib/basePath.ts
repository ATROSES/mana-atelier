// Served from the custom domain root (ateliermanas.com), so no path prefix.
export const BASE_PATH = "";

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`;
}
