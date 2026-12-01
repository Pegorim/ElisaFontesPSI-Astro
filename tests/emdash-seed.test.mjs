import assert from 'node:assert/strict';
import test from 'node:test';
import { cp, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildSeed, getSaoPauloDateKey } from '../scripts/generate-emdash-seed.mjs';

const manifest = JSON.parse(await readFile(new URL('../scripts/published-blog-migration.json', import.meta.url)));
const now = new Date('2026-12-01T15:00:00Z');

test('uses the calendar date in São Paulo for publication decisions', () => {
  assert.equal(getSaoPauloDateKey(new Date('2026-08-26T02:00:00Z')), '2026-08-25');
  assert.equal(getSaoPauloDateKey(new Date('2026-08-26T15:00:00Z')), '2026-08-26');
});

test('preserves all 31 verified public URLs, article content and local cover images', async () => {
  const { content: { posts } } = await buildSeed({ now });
  assert.deepEqual(posts.filter(p => p.status === 'published').map(p => p.slug).sort(), manifest.slugs);
  assert.equal(manifest.slugs.length, 31);
  for (const post of posts) {
    assert.ok(post.data.title);
    assert.ok(post.data.description);
    assert.ok(post.data.content.length > 0);
    assert.match(post.data.publication_date, /^\d{4}-\d{2}-\d{2}T12:00:00\.000Z$/);
    assert.equal(post.bylines[0].byline, 'byline:elisa-fontes');
    if (post.data.image_url?.startsWith('/')) {
      const image = await readFile(new URL(`../public${post.data.image_url}`, import.meta.url));
      assert.ok(image.length > 0, post.slug);
    }
  }
});

test('unknown new articles stay drafts even after their planned date', async () => {
  const sourceDir = await mkdtemp(join(tmpdir(), 'elisa-seed-test-'));
  await cp(new URL('../src/content/blog/', import.meta.url), sourceDir, { recursive: true });
  const article = await readFile(join(sourceDir, 'ansiedade.md'), 'utf8');
  await writeFile(join(sourceDir, 'unapproved-article.md'), article);
  const seed = await buildSeed({ sourceDir, now });
  assert.equal(seed.content.posts.find(p => p.slug === 'unapproved-article').status, 'draft');
  assert.equal(seed.content.posts.filter(p => p.status === 'published').length, 31);
});

test('refuses incomplete migration rather than silently dropping public articles', async () => {
  const sourceDir = await mkdtemp(join(tmpdir(), 'elisa-empty-seed-test-'));
  await assert.rejects(buildSeed({ sourceDir, now }), /Published articles missing from migration/);
});

test('future publication dates remain private even for allowlisted articles', async () => {
  const seed = await buildSeed({ now: new Date('2026-08-26T02:00:00Z') });
  assert.equal(seed.content.posts.find(p => p.slug === 'ansiedade-generalizada-quando-procurar-terapia').status, 'draft');
});
