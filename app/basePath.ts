// NEXT_PUBLIC_* values are substituted into the bundle at build time, so this
// is a plain string by the time it runs in the browser. It is set from
// next.config.ts and matches the basePath there.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Prefixes a path in /public. Needed because basePath does not rewrite URLs
// written by hand — only the ones Next generates itself. Without it the icons
// resolve to /graphics/*.svg while the files are served from
// /grid-therapy-next/graphics/*.svg.
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}
