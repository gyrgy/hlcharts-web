/**
 * No waiting text may be a search result's description: each is shown through
 * <Waiting> (data-nosnippet), never in an element of its own.
 */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const APP = path.join(__dirname, '../../../app');
/** An element whose own text starts with, or falls back to, a waiting text. */
const IN_ELEMENT = /<(\w+)\b[^>]*>[^<]*?(?:Waiting for|Loading[^<'"`]*…)/g;
/** The search box's list exists only after a visitor opens it. */
const ALLOWED = new Set(['Waiting', 'li']);

const sources = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return sources(full);
    return e.name.endsWith('.tsx') ? [full] : [];
  });

describe('waiting texts', () => {
  const found = sources(APP).flatMap((file) =>
    [...fs.readFileSync(file, 'utf8').matchAll(IN_ELEMENT)].map((m) => ({
      file: path.relative(APP, file),
      tag: m[1],
    }))
  );

  it('are found at all', () => {
    expect(found.filter((f) => f.tag === 'Waiting').length).toBeGreaterThan(15);
  });

  it('are shown through <Waiting> everywhere', () => {
    expect(found.filter((f) => !ALLOWED.has(f.tag))).toEqual([]);
  });

  it('carry the attribute on an element Google reads it on', () => {
    for (const [file, tag] of [
      ['components/waiting.tsx', 'div'],
      ['components/chart-loading.tsx', 'div'],
      ['live-status.tsx', 'span'],
    ]) {
      const source = fs.readFileSync(path.join(APP, file), 'utf8');
      expect([file, new RegExp(`<${tag}\\s+data-nosnippet=""`).test(source)]).toEqual([file, true]);
    }
  });
});
