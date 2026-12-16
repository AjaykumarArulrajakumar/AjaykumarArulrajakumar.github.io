/** Path to a file in /public. The private preview sets window.__ROOT__ so files resolve from any folder. */
export function asset(path: string) {
  if (typeof window === "undefined") return path;
  const root = (window as unknown as { __ROOT__?: string }).__ROOT__;
  return root ? root + path.replace(/^\//, "") : path;
}

/** Link to another page of the site, e.g. pageHref("projects", "shopnest"). In the private preview the
 *  host needs the file name, so it links to …/index.html there. */
export function pageHref(...parts: string[]) {
  const rel = parts.join("/") + "/";
  if (typeof window === "undefined") return "/" + rel;
  const root = (window as unknown as { __ROOT__?: string }).__ROOT__;
  return root ? root + rel + "index.html" : "/" + rel;
}
