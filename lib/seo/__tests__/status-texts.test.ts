/**
 * No waiting or error text may be a search result's description: each is shown
 * through <Waiting> or <Problem> (data-nosnippet), never in an element of its
 * own. The page sources are parsed, so a text is found whether it is written
 * out, a fallback (`error || 'Loading…'`) or a variable holding an error.
 */
import fs from 'fs';
import path from 'path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const APP = path.join(__dirname, '../../../app');
const STATUS_TEXT =
  /Waiting for|Could not (?:load|reach)|did not load|refresh failed|^\s*(?:Loading|Reading|Checking)[^]*…/;
const ERROR_NAME = /error$/i;
/** Shown through one of these, a text is out of search results. */
const PROTECTED = new Set(['Waiting', 'Problem']);
/** Pages no search engine is sent to: checks for us. */
const NOT_INDEXED = /^(?:live-client|feed-test)\//;
/** The search box's list exists only after a visitor opens it. */
const ALLOWED = new Set(['components/market-search.tsx: Loading…']);

const sources = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return sources(full);
    return e.name.endsWith('.tsx') ? [full] : [];
  });

/** The expressions an expression in JSX can put on the page: `a && b` shows b, `a || b` either. */
function shown(e: ts.Expression): ts.Expression[] {
  if (ts.isParenthesizedExpression(e)) return shown(e.expression);
  if (ts.isConditionalExpression(e)) return [...shown(e.whenTrue), ...shown(e.whenFalse)];
  if (ts.isBinaryExpression(e)) {
    if (e.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) return shown(e.right);
    return [...shown(e.left), ...shown(e.right)];
  }
  if (ts.isTemplateExpression(e))
    return [e, ...e.templateSpans.flatMap((s) => shown(s.expression))];
  return [e];
}

function isStatus(e: ts.Expression, source: ts.SourceFile): boolean {
  if (ts.isStringLiteralLike(e)) return STATUS_TEXT.test(e.text);
  if (ts.isTemplateExpression(e)) return STATUS_TEXT.test(e.head.text);
  if (ts.isIdentifier(e))
    return (
      ERROR_NAME.test(e.text) || (e.text === 'note' && source.text.includes('setNote(')) // a state holding an error, not a prop
    );
  if (ts.isPropertyAccessExpression(e)) return ERROR_NAME.test(e.name.text);
  return ts.isCallExpression(e) && /^String\((?:e|err|error)\)$/.test(e.getText(source));
}

/** Whether an element around the node keeps its text out of search results. */
function isProtected(node: ts.Node, source: ts.SourceFile): boolean {
  for (let n: ts.Node | undefined = node.parent; n; n = n.parent) {
    if (!ts.isJsxElement(n)) continue;
    const { tagName, attributes } = n.openingElement;
    const tag = tagName.getText(source);
    if (PROTECTED.has(tag)) return true;
    const marked = attributes.properties.some((a) => a.name?.getText(source) === 'data-nosnippet');
    if (marked && ['span', 'div', 'section'].includes(tag)) return true;
  }
  return false;
}

interface Found {
  where: string;
  ok: boolean;
}

function statusTexts(file: string): Found[] {
  const name = path.relative(APP, file);
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const found: Found[] = [];
  const visit = (node: ts.Node): void => {
    const inJsx = node.parent && (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent));
    const isText = ts.isJsxText(node) && STATUS_TEXT.test(node.text);
    const isValue =
      ts.isJsxExpression(node) &&
      node.expression !== undefined &&
      shown(node.expression).some((e) => isStatus(e, source));
    if (inJsx && (isText || isValue))
      found.push({
        where: `${name}: ${node.getText(source).trim().replace(/\s+/g, ' ')}`,
        ok: isProtected(node, source),
      });
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const files = sources(APP).filter((f) => !NOT_INDEXED.test(path.relative(APP, f)));
const found = files.flatMap(statusTexts);

describe('waiting and error texts', () => {
  it('are found at all', () => {
    expect(found.filter((f) => f.where.includes('Waiting for')).length).toBeGreaterThan(12);
    expect(found.filter((f) => /error\}$/i.test(f.where)).length).toBeGreaterThan(12);
    expect(found.filter((f) => f.where.includes('{note}')).length).toBeGreaterThan(3);
  });

  it('are kept out of search results everywhere', () => {
    expect(found.filter((f) => !f.ok && !ALLOWED.has(f.where)).map((f) => f.where)).toEqual([]);
  });

  it('are not written as an error- or warning-coloured line of their own', () => {
    const own = /<p\b[^>]*style=\{\{[^}]*\bcolor: 'var\(--(?:destructive|warning)\)'/;
    expect(
      files.filter((f) => own.test(fs.readFileSync(f, 'utf8'))).map((f) => path.relative(APP, f))
    ).toEqual([]);
  });

  it('carry the attribute on an element Google reads it on', () => {
    for (const [file, tag] of [
      ['components/waiting.tsx', 'div'],
      ['components/problem.tsx', 'div'],
      ['components/chart-loading.tsx', 'div'],
      ['live-status.tsx', 'span'],
    ]) {
      const source = fs.readFileSync(path.join(APP, file), 'utf8');
      expect([file, new RegExp(`<${tag}\\s+data-nosnippet=""`).test(source)]).toEqual([file, true]);
    }
  });
});
