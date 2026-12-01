/**
 * The live pages' explanations are in the HTML whether or not live data
 * arrives: search engines often get none, and until 2026-12-01 these pages had
 * 34 to 94 words for them to read. Each page hands its notes to its live part,
 * which prints them in every state.
 */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const APP = path.join(__dirname, '../../../app');
const read = (file: string): string => fs.readFileSync(path.join(APP, file), 'utf8');

/** Page folder, live part, its exported function, notes. */
const PAGES: [string, string, string, string][] = [
  ['exchanges', 'exchanges-view', 'ExchangesView', 'ExchangesNotes'],
  ['funding', 'funding-view', 'FundingView', 'FundingNotes'],
  ['lending', 'lending-board', 'LendingBoard', 'LendingNotes'],
  ['liquidity', 'liquidity-view', 'LiquidityView', 'LiquidityNotes'],
  ['listings', 'listings-view', 'ListingsView', 'ListingsNotes'],
  ['open-interest', 'oi-view', 'OiView', 'OiNotes'],
  ['volume', 'volume-view', 'VolumeView', 'VolumeNotes'],
];

describe("the live pages' notes", () => {
  it.each(PAGES)('/%s/ hands them to its live part', (folder, _file, view, notes) => {
    expect(read(`${folder}/page.tsx`)).toContain(`<${view} notes={<${notes} />} />`);
  });

  it.each(PAGES)('/%s/ prints them in every state', (folder, file, view) => {
    const body = read(`${folder}/${file}.tsx`).split(`export function ${view}(`)[1];
    // Before the data: only through NotReady, never nothing or a status line alone.
    expect(body).not.toMatch(/return null;|return \(?\s*<(?:Problem|Waiting)\b/);
    expect(body).toMatch(/<NotReady notes=\{notes\}/);
    // With the data.
    expect(body).toMatch(/\n\s+\{notes\}\n/);
  });

  it.each(PAGES)('/%s/ has notes with no live part of their own', (folder, _file, _view, notes) => {
    const file = fs
      .readdirSync(path.join(APP, folder))
      .find((f) => f.endsWith('-notes.tsx')) as string;
    const source = read(`${folder}/${file}`);
    expect(source).toContain(`export function ${notes}()`);
    expect(source).not.toMatch(/'use client'|use[A-Z]\w+\(/);
  });
});
