/** The site's icons: it was public for six weeks with none, and every page asked for /favicon.ico and got a 404. */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const APP = path.join(__dirname, '../../../app');
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47]);

describe('the icon files', () => {
  it('favicon.ico holds 16, 32 and 48 pixel PNG images, each whole', () => {
    const ico = fs.readFileSync(path.join(APP, 'favicon.ico'));
    const count = ico.readUInt16LE(4);
    const entries = Array.from({ length: count }, (_, i) => {
      const at = 6 + 16 * i;
      return {
        size: ico.readUInt8(at),
        length: ico.readUInt32LE(at + 8),
        offset: ico.readUInt32LE(at + 12),
      };
    });
    expect(entries.map((e) => e.size)).toEqual([16, 32, 48]);
    for (const e of entries) {
      expect(ico.subarray(e.offset, e.offset + 4)).toEqual(PNG);
      expect(e.offset + e.length).toBeLessThanOrEqual(ico.length);
    }
  });

  it('apple-icon.png is 180 pixels square', () => {
    const png = fs.readFileSync(path.join(APP, 'apple-icon.png'));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);
  });

  it('logo.png, the link directories ask for, is 400 pixels square', () => {
    const png = fs.readFileSync(path.join(APP, '../public/logo.png'));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([400, 400]);
  });

  it('icon.svg is there', () => {
    expect(fs.readFileSync(path.join(APP, 'icon.svg'), 'utf8')).toContain('<svg');
  });
});
