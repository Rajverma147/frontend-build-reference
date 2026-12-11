const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/frontend-build-reference" : "";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}
