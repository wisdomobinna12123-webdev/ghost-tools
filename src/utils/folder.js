import { assertSafeName } from "./validation.js";

/**
 * @typedef {"file" | "dir"} NodeType
 * @typedef {{ name: string, type: NodeType, children: TreeNode[] }} TreeNode
 */

const FILE_BASENAMES = new Set([
  "license",
  "licence",
  "makefile",
  "dockerfile",
  "gemfile",
  "rakefile",
  "procfile",
  "readme",
  "changelog",
  "authors",
  "copying",
  "notice",
  "codeowners",
]);

export const GHOST_EXAMPLE = `ghost-tools/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── .gitignore
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── llms-full.txt
│   ├── manifest.webmanifest
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
├── scripts/
│   └── generate-sitemap.js
├── docs/
│   ├── SEO-SETUP.md
│   ├── DEPLOYMENT.md
│   └── TESTING.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── tools.js
    ├── utils/
    │   ├── clipboard.js
    │   ├── downloads.js
    │   ├── formatters.js
    │   └── validation.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ToolCard.jsx
    │   ├── ToolLayout.jsx
    │   └── SEO.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── NotFound.jsx
    │   └── JsonFormatter.jsx
    └── styles/
        ├── global.css
        ├── components.css
        ├── tools.css
        └── responsive.css`;

/** @param {number} a @param {number} b */
function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

/** @param {string} name */
function looksLikeFile(name) {
  const base = name.toLowerCase();
  if (FILE_BASENAMES.has(base)) return true;
  if (base.startsWith(".")) return true;
  return /\.[A-Za-z0-9][\w.-]*$/.test(name);
}

/**
 * @param {string} rawName
 */
function readName(rawName) {
  const trimmed = rawName.replace(/\s+$/g, "").replace(/^\s+/g, "");
  const explicitDir = trimmed.endsWith("/");
  const name = explicitDir ? trimmed.replace(/\/+$/g, "") : trimmed;
  assertSafeName(name);
  return { name, explicitDir };
}

/**
 * @param {string} source
 * @returns {TreeNode[]}
 */
export function parseFolderStructure(source) {
  const text = source.replace(/^\uFEFF/, "").replace(/\u00a0/g, " ").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const rawLines = text.split("\n");
  const lines = [];
  rawLines.forEach((raw, index) => {
    if (raw.trim()) lines.push({ raw, line: index + 1 });
  });
  if (lines.length === 0) throw new Error("Paste a folder structure first.");

  const treeMode = lines.some((line) => /[│├└]/.test(line.raw));
  /** @type {{ depth: number, name: string, explicitDir: boolean, line: number }[]} */
  const items = treeMode ? lines.map((line) => parseTreeLine(line.raw, line.line)) : parseIndentLines(lines);

  /** @type {TreeNode[]} */
  const roots = [];
  /** @type {{ depth: number, node: TreeNode }[]} */
  const stack = [];

  items.forEach((item, index) => {
    if (index > 0 && item.depth > items[index - 1].depth + 1) {
      throw new Error(`“${item.name}” skips a level. Use consistent indentation or tree characters.`);
    }
    let hasChild = false;
    for (let cursor = index + 1; cursor < items.length; cursor += 1) {
      if (items[cursor].depth <= item.depth) break;
      if (items[cursor].depth > item.depth + 1 && !hasChild) {
        throw new Error(`“${items[cursor].name}” is nested too deeply under “${item.name}”.`);
      }
      if (items[cursor].depth === item.depth + 1) hasChild = true;
    }
    /** @type {NodeType} */
    let type = "file";
    if (item.explicitDir || hasChild) type = "dir";
    else if (looksLikeFile(item.name)) type = "file";
    else type = "dir";

    /** @type {TreeNode} */
    const node = { name: item.name, type, children: [] };
    while (stack.length && stack[stack.length - 1].depth >= item.depth) stack.pop();
    if (item.depth === 0) {
      if (roots.some((root) => root.name === node.name)) {
        throw new Error(`“${node.name}” is listed twice at the top level.`);
      }
      roots.push(node);
    } else {
      const parent = stack[stack.length - 1];
      if (!parent) throw new Error(`“${item.name}” has no parent. Check the indentation.`);
      if (parent.node.children.some((child) => child.name === node.name)) {
        throw new Error(`“${node.name}” appears twice inside “${parent.node.name}”.`);
      }
      parent.node.children.push(node);
    }
    if (node.type === "dir") stack.push({ depth: item.depth, node });
  });

  return roots;
}

/**
 * @param {string} raw
 * @param {number} line
 */
function parseTreeLine(raw, line) {
  const expanded = raw.replace(/\t/g, "    ");
  const match = expanded.match(/^((?:│   |    )*)((?:├|└)─{2,}\s*)(.*)$/);
  if (match) {
    const depth = match[1].length / 4 + 1;
    if (!Number.isInteger(depth)) {
      throw new Error(`Line ${line} has uneven tree spacing. Use groups of four characters before ├── or └──.`);
    }
    const named = readName(match[3]);
    return { depth, ...named, line };
  }
  if (/[│├└]/.test(expanded)) {
    throw new Error(`Line ${line} has tree characters that could not be read. Use ├── or └──.`);
  }
  const spaces = expanded.match(/^ */)?.[0].length ?? 0;
  if (spaces % 4 !== 0) {
    throw new Error(`Line ${line} mixes plain indentation with a tree. Indent root items by multiples of four spaces, or remove the indent.`);
  }
  const named = readName(expanded.trim());
  return { depth: spaces / 4, ...named, line };
}

/**
 * @param {{ raw: string, line: number }[]} lines
 */
function parseIndentLines(lines) {
  const expanded = lines.map((line) => ({ ...line, raw: line.raw.replace(/\t/g, "    ") }));
  const indents = expanded.map((line) => line.raw.match(/^ */)?.[0].length ?? 0).filter((count) => count > 0);
  let unit = 2;
  if (indents.length > 0) {
    if (indents.every((count) => count % 4 === 0)) unit = 4;
    else if (indents.every((count) => count % 2 === 0)) unit = 2;
    else {
      throw new Error("Ambiguous indentation. Use 2 spaces, 4 spaces, or ├── / └── tree characters.");
    }
    const step = indents.reduce((current, value) => gcd(current, value));
    if (step !== unit && step !== 0) {
      if (step === 2 || step === 4) unit = step;
    }
  }
  return expanded.map((line) => {
    const spaces = line.raw.match(/^ */)?.[0].length ?? 0;
    if (spaces % unit !== 0) {
      throw new Error(`Line ${line.line} is not indented by multiples of ${unit} spaces.`);
    }
    const named = readName(line.raw.trim());
    return { depth: spaces / unit, ...named, line: line.line };
  });
}

/**
 * @param {TreeNode[]} nodes
 * @param {string} [prefix]
 * @returns {string[]}
 */
export function flattenTree(nodes, prefix = "") {
  /** @type {string[]} */
  const paths = [];
  nodes.forEach((node) => {
    const path = prefix ? `${prefix}/${node.name}` : node.name;
    paths.push(node.type === "dir" ? `${path}/` : path);
    if (node.children.length) paths.push(...flattenTree(node.children, path));
  });
  return paths;
}

/**
 * @param {TreeNode[]} nodes
 */
export async function structureToZip(nodes) {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  /** @type {Set<string>} */
  const seen = new Set();
  /**
   * @param {TreeNode} node
   * @param {string} prefix
   */
  const add = (node, prefix) => {
    const path = prefix ? `${prefix}/${node.name}` : node.name;
    if (seen.has(path)) throw new Error(`Duplicate path “${path}”.`);
    seen.add(path);
    if (node.type === "dir") {
      if (node.children.length === 0) zip.file(`${path}/`, null, { dir: true });
      node.children.forEach((child) => add(child, path));
      return;
    }
    zip.file(path, "");
  };
  nodes.forEach((node) => add(node, ""));
  return zip.generateAsync({ type: "blob" });
}
