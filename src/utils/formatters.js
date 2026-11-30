/** @param {string} text */
export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** @param {string} input */
export function encodeBase64Utf8(input) {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** @param {string} input */
export function decodeBase64Utf8(input) {
  const compact = input.trim().replace(/\s/g, "");
  if (!compact) throw new Error("Enter Base64 text to decode.");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(compact) || compact.length % 4 !== 0) {
    throw new Error("That is not valid Base64. Check padding and characters.");
  }
  let binary = "";
  try {
    binary = atob(compact);
  } catch {
    throw new Error("That is not valid Base64.");
  }
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("The Base64 decoded, but it is not valid UTF-8 text.");
  }
}

/** @param {number} bytes */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * @param {number} r
 * @param {number} g
 * @param {number} b
 */
export function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return { h: Math.round(h * 60), s: Math.round(s * 100), l: Math.round(l * 100) };
}

/** @param {string} hex */
export function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const LOREM = [
  "Ghost tools stay in the browser so the work never has to leave the machine.",
  "A quiet interface is faster to scan than a dashboard crowded with decoration.",
  "Developers format data, compare drafts, and generate fixtures dozens of times a day.",
  "Private utilities should not ask for an account before they can be useful.",
  "Readable output matters as much as a correct result.",
  "Small focused tools beat a single application that tries to own every workflow.",
  "Structure is easier to trust when the preview matches the file that will download.",
  "Good defaults remove decisions that do not change the outcome.",
  "Text is still the most portable format between editors, tickets, and terminals.",
  "A tool that fails clearly is more useful than one that fails silently.",
  "Local processing keeps sample data, keys, and drafts off someone else's server.",
  "The best utility is the one that is already open when the task appears.",
  "Precise labels save more time than clever names.",
  "Consistency across tools is a feature, not a style preference.",
  "Empty states should tell the next action, not apologize for being empty.",
  "Compression, encoding, and formatting are chores until they are one click away.",
  "Search should answer with the tool, not with a marketing page.",
  "A folder tree is a promise about where every file will live.",
  "Calculators earn trust when the formula is visible next to the result.",
  "Offline support begins after the app has been installed, not before.",
];

/** @param {number} count */
export function loremParagraphs(count) {
  const safe = Math.min(10, Math.max(1, count));
  const paragraphs = [];
  for (let p = 0; p < safe; p += 1) {
    const sentences = [];
    const length = 4 + ((p * 3) % 3);
    for (let s = 0; s < length; s += 1) {
      sentences.push(LOREM[(p * 5 + s) % LOREM.length]);
    }
    paragraphs.push(sentences.join(" "));
  }
  return paragraphs.join("\n\n");
}

/** @param {string} text */
export function wordStats(text) {
  const characters = [...text].length;
  const charactersNoSpaces = [...text.replace(/\s/g, "")].length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const sentences = trimmed ? (trimmed.match(/[.!?]+(?=\s|$)/g) || []).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((part) => part.trim()).length : 0;
  const minutes = words / 200;
  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingMinutes: words === 0 ? 0 : minutes,
  };
}

/** @param {string} text */
export function toTitleCase(text) {
  return text.toLowerCase().replace(/\p{L}[\p{L}\p{N}]*/gu, (word) => word.charAt(0).toUpperCase() + word.slice(1));
}

/** @param {string} text */
export function toCamelCase(text) {
  const parts = text
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter(Boolean);
  return parts.map((part, index) => (index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1))).join("");
}

/** @param {string} text */
export function toSnakeCase(text) {
  return text
    .replace(/([a-z\d])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
}

/** @param {string} text */
export function toKebabCase(text) {
  return toSnakeCase(text).replace(/_/g, "-");
}

/** @param {string} text */
export function toSentenceCase(text) {
  const lower = text.toLowerCase().replace(/\s+/g, " ").trim();
  if (!lower) return "";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** @param {string} text */
export function reverseCharacters(text) {
  return Array.from(text).reverse().join("");
}

/** @param {string} text */
export function reverseWords(text) {
  return text
    .split(/(\s+)/)
    .reduce((parts, token, index, all) => {
      if (/^\s+$/.test(token)) return parts;
      return parts;
    }, "")
    .length >= 0
    ? text
        .split("\n")
        .map((line) => {
          const words = line.split(/(\s+)/);
          const onlyWords = words.filter((token) => token.trim().length > 0).reverse();
          let cursor = 0;
          return words
            .map((token) => {
              if (!token.trim()) return token;
              const next = onlyWords[cursor];
              cursor += 1;
              return next;
            })
            .join("");
        })
        .join("\n")
    : text;
}

/** @param {string} text */
export function reverseLines(text) {
  return text.split(/\r?\n/).reverse().join("\n");
}

/**
 * @param {string} pattern
 * @param {string} flags
 * @param {string} text
 */
export function testRegex(pattern, flags, text) {
  if (!pattern.trim()) {
    return { count: 0, html: escapeHtml(text), error: "Enter a regular expression.", skippedEmpty: false };
  }
  const unique = Array.from(new Set(flags.replace(/[^gim]/gi, "").toLowerCase().split(""))).join("");
  let expression;
  try {
    expression = new RegExp(pattern, unique.includes("g") ? unique : `${unique}g`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid regular expression.";
    return { count: 0, html: escapeHtml(text), error: message, skippedEmpty: false };
  }
  let html = "";
  let last = 0;
  let count = 0;
  let skippedEmpty = false;
  let guard = 0;
  while (guard < 20000) {
    guard += 1;
    const match = expression.exec(text);
    if (!match) break;
    if (match[0].length === 0) {
      skippedEmpty = true;
      expression.lastIndex = match.index + 1;
      continue;
    }
    count += 1;
    html += escapeHtml(text.slice(last, match.index));
    html += `<mark>${escapeHtml(match[0])}</mark>`;
    last = match.index + match[0].length;
    if (!expression.global) break;
  }
  html += escapeHtml(text.slice(last));
  return { count, html, error: "", skippedEmpty };
}

/** @param {string} input */
export function encodeUrlComponent(input) {
  return encodeURIComponent(input);
}

/** @param {string} input */
export function decodeUrlComponent(input) {
  try {
    return decodeURIComponent(input.replace(/\+/g, " "));
  } catch {
    throw new Error("That text is not a valid encoded URL component.");
  }
}

/**
 * @param {string} input
 * @returns {{ key: string, value: string }[]}
 */
export function parseQuery(input) {
  const trimmed = input.trim();
  if (!trimmed) return [];
  let query = trimmed;
  try {
    if (trimmed.includes("://")) {
      query = new URL(trimmed).search.replace(/^\?/, "");
    } else if (trimmed.startsWith("?")) {
      query = trimmed.slice(1);
    } else if (trimmed.includes("?") && !trimmed.includes(" ")) {
      query = trimmed.slice(trimmed.indexOf("?") + 1);
    }
  } catch {
    throw new Error("That does not look like a valid URL.");
  }
  if (!query) return [];
  return query.split("&").filter(Boolean).map((pair) => {
    const index = pair.indexOf("=");
    const rawKey = index === -1 ? pair : pair.slice(0, index);
    const rawValue = index === -1 ? "" : pair.slice(index + 1);
    let key = rawKey;
    let value = rawValue;
    try {
      key = decodeURIComponent(rawKey.replace(/\+/g, " "));
    } catch {
      key = rawKey;
    }
    try {
      value = decodeURIComponent(rawValue.replace(/\+/g, " "));
    } catch {
      value = rawValue;
    }
    return { key, value };
  });
}

export function createUuid() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * @param {{ upper: boolean, lower: boolean, numbers: boolean, symbols: boolean, length: number }} options
 */
export function generatePassword(options) {
  const sets = [];
  if (options.lower) sets.push("abcdefghijkmnopqrstuvwxyz");
  if (options.upper) sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
  if (options.numbers) sets.push("23456789");
  if (options.symbols) sets.push("!@#$%^&*()-_=+[]{};:,.?");
  if (sets.length === 0) {
    throw new Error("Turn on at least one character type.");
  }
  const length = Math.min(64, Math.max(8, options.length));
  const all = sets.join("");
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  const chars = [];
  sets.forEach((set, index) => {
    if (index < length) chars.push(set[values[index] % set.length]);
  });
  for (let i = chars.length; i < length; i += 1) {
    chars.push(all[values[i] % all.length]);
  }
  const shuffle = new Uint32Array(chars.length);
  crypto.getRandomValues(shuffle);
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = shuffle[i] % (i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  const password = chars.join("");
  const entropy = length * Math.log2(all.length);
  const strength = entropy < 50 ? "Weak" : entropy < 80 ? "Medium" : "Strong";
  return { password, strength, entropy };
}

/**
 * @param {string} aText
 * @param {string} bText
 */
export function diffLines(aText, bText) {
  const a = aText.replace(/\r\n/g, "\n").split("\n");
  const b = bText.replace(/\r\n/g, "\n").split("\n");
  const n = a.length;
  const m = b.length;
  if (n * m > 2500000) {
    throw new Error("These texts are too long to compare here. Try under about 2,000 lines each.");
  }
  const dp = new Uint32Array((n + 1) * (m + 1));
  const at = (i, j) => i * (m + 1) + j;
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[at(i, j)] = a[i] === b[j] ? dp[at(i + 1, j + 1)] + 1 : Math.max(dp[at(i + 1, j)], dp[at(i, j + 1)]);
    }
  }
  /** @type {{ kind: "same" | "del" | "add", text: string }[]} */
  const parts = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      parts.push({ kind: "same", text: a[i] });
      i += 1;
      j += 1;
    } else if (dp[at(i + 1, j)] >= dp[at(i, j + 1)]) {
      parts.push({ kind: "del", text: a[i] });
      i += 1;
    } else {
      parts.push({ kind: "add", text: b[j] });
      j += 1;
    }
  }
  while (i < n) {
    parts.push({ kind: "del", text: a[i] });
    i += 1;
  }
  while (j < m) {
    parts.push({ kind: "add", text: b[j] });
    j += 1;
  }
  const changed = parts.filter((part) => part.kind !== "same").length;
  return { parts, changed };
}

/**
 * @param {string} isoDate
 * @param {Date} [today]
 */
export function calculateAge(isoDate, today = new Date()) {
  if (!isoDate) throw new Error("Choose a date of birth.");
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) throw new Error("Enter a valid date.");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dob = new Date(year, month - 1, day);
  if (dob.getFullYear() !== year || dob.getMonth() !== month - 1 || dob.getDate() !== day) {
    throw new Error("That date does not exist on the calendar.");
  }
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (dob > now) throw new Error("Date of birth cannot be in the future.");
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();
  if (days < 0) {
    months -= 1;
    const previous = new Date(now.getFullYear(), now.getMonth(), 0);
    days += previous.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  const totalDays = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(year, month - 1, day)) / 86400000);
  let nextYear = now.getFullYear();
  const birthdayThisYear = birthdayOn(nextYear, month, day);
  let next = birthdayThisYear;
  if (next < now) {
    nextYear += 1;
    next = birthdayOn(nextYear, month, day);
  }
  const daysUntil = Math.round((Date.UTC(next.getFullYear(), next.getMonth(), next.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  return { years, months, days, totalDays, next, daysUntil };
}

/**
 * @param {number} year
 * @param {number} month
 * @param {number} day
 */
function birthdayOn(year, month, day) {
  if (month === 2 && day === 29 && !isLeap(year)) return new Date(year, 1, 28);
  return new Date(year, month - 1, day);
}

/** @param {number} year */
function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * @param {number} heightCm
 * @param {number} weightKg
 */
export function calculateBmi(heightCm, weightKg) {
  if (!Number.isFinite(heightCm) || heightCm < 50 || heightCm > 280) {
    throw new Error("Enter a height between 50 and 280 cm.");
  }
  if (!Number.isFinite(weightKg) || weightKg < 10 || weightKg > 400) {
    throw new Error("Enter a weight between 10 and 400 kg.");
  }
  const metres = heightCm / 100;
  const bmi = weightKg / (metres * metres);
  let category = "Obese";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  const min = 18.5 * metres * metres;
  const max = 24.9 * metres * metres;
  return { bmi, category, min, max };
}

/**
 * @param {string | number} input
 */
export function timestampToDate(input) {
  const raw = String(input).trim();
  if (!/^-?\d+(\.\d+)?$/.test(raw)) throw new Error("Enter a numeric Unix timestamp.");
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new Error("That timestamp is not a finite number.");
  const millis = Math.abs(value) >= 1e12 ? value : value * 1000;
  const date = new Date(millis);
  if (Number.isNaN(date.getTime())) throw new Error("That timestamp is outside the range this browser can show.");
  return date;
}

/** @param {string} value */
export function dateInputToTimestamp(value) {
  if (!value) throw new Error("Choose a date and time.");
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error("That date is invalid.");
  return Math.floor(date.getTime() / 1000);
}

/**
 * @param {"javascript" | "css" | "html" | "json"} language
 * @param {string} source
 */
export async function formatSource(language, source) {
  if (!source.trim()) throw new Error("Paste some code before formatting.");
  if (language === "json") {
    try {
      return JSON.stringify(JSON.parse(source), null, 2);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid JSON";
      throw new Error(`JSON could not be parsed. ${message}`);
    }
  }
  const prettier = await import("prettier/standalone");
  const estree = await import("prettier/plugins/estree");
  const format = prettier.format;
  if (language === "javascript") {
    const babel = await import("prettier/plugins/babel");
    return format(source, { parser: "babel", plugins: [babel, estree], printWidth: 80 });
  }
  if (language === "css") {
    const postcss = await import("prettier/plugins/postcss");
    return format(source, { parser: "css", plugins: [postcss], printWidth: 80 });
  }
  const html = await import("prettier/plugins/html");
  return format(source, { parser: "html", plugins: [html], printWidth: 80 });
}
