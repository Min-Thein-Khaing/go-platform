import { GITHUB_RAW_BASE } from '../data/curriculum';

const fileCache = new Map<string, string>();

export async function fetchRepoFile(relPath: string): Promise<string> {
  if (fileCache.has(relPath)) {
    return fileCache.get(relPath)!;
  }

  // Encode each path segment to handle spaces in folder names like "02.variable and Type"
  const encodedPath = relPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');

  const url = `${GITHUB_RAW_BASE}/${encodedPath}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`GitHub မှ ဖိုင်ဖတ်ယူ၍မရပါ (${res.status})`);
  }
  const text = await res.text();
  fileCache.set(relPath, text);
  return text;
}
