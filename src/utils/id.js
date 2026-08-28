export function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-+|-+$)/g, "");
}

/**
 * Builds a URL/key-safe id from `base`, guaranteed not to collide with
 * anything in `existingIds`. If the slug is already taken, a numeric
 * suffix is appended (e.g. "phishing", "phishing-2", "phishing-3", ...).
 */
export function makeUniqueId(base, existingIds = []) {
  const root = slugify(base) || "item";
  let candidate = root;
  let n = 2;
  while (existingIds.includes(candidate)) {
    candidate = `${root}-${n}`;
    n += 1;
  }
  return candidate;
}
