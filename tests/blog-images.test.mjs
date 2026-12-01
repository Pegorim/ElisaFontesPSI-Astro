import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const contentDirectory = path.join(root, 'src/content/blog');
const publicDirectory = path.join(root, 'public');

test('every local blog cover image exists in public/', async () => {
  const articles = (await readdir(contentDirectory)).filter((name) => name.endsWith('.md'));
  assert.ok(articles.length > 0, 'Expected blog articles to validate');
  const missing = [];
  let checked = 0;

  for (const article of articles) {
    const source = await readFile(path.join(contentDirectory, article), 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
    assert.ok(frontmatter, `${article}: missing frontmatter`);
    const imageLine = frontmatter.match(/^image:\s*(.+)$/m)?.[1]?.trim();
    if (!imageLine) continue;
    const image = imageLine.replace(/^(["'])(.*)\1$/, '$2');
    if (/^https?:\/\//.test(image)) continue;

    assert.ok(image.startsWith('/') && !image.startsWith('//'), `${article}: expected a root-relative cover image`);
    const pathname = decodeURIComponent(new URL(image, 'https://example.invalid').pathname);
    const imageFile = path.join(publicDirectory, pathname);
    checked += 1;
    try {
      if (!(await stat(imageFile)).isFile()) missing.push(`${article}: ${image} is not a file`);
    } catch {
      missing.push(`${article}: ${image} does not exist`);
    }
  }

  assert.ok(checked > 0, 'Expected local cover images to validate');
  assert.deepEqual(missing, [], `Broken blog cover images:\n${missing.join('\n')}`);
});
