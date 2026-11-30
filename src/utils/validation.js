/** @param {string} name */
export function assertSafeName(name) {
  if (!name || !name.trim()) {
    throw new Error("A line has an empty name.");
  }
  if (name.includes("\0")) {
    throw new Error("A name contains an invalid character.");
  }
  if (/[\\/]/.test(name)) {
    throw new Error(`“${name}” contains a slash. Put each folder or file on its own line.`);
  }
  if (name === "." || name === ".." || name.split(/[\\/]/).includes("..")) {
    throw new Error(`“${name}” is not a safe path.`);
  }
  if (/[<>:"|?*]/.test(name) || /[\u0000-\u001f]/.test(name)) {
    throw new Error(`“${name}” contains a character that cannot be stored safely in a ZIP.`);
  }
  if (name.length > 180) {
    throw new Error(`“${name}” is too long.`);
  }
}

/** @param {string} value */
export function parseHexColor(value) {
  const raw = value.trim().replace(/^#/, "");
  if (!/^[\da-fA-F]{3}$|^[\da-fA-F]{6}$/.test(raw)) return null;
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  return `#${full.toLowerCase()}`;
}

/** @param {string} value */
export function isProbablyImageMime(value) {
  return ["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"].includes(value);
}
