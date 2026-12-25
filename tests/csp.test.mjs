import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const le = (f) => readFileSync(new URL(f, raiz), 'utf8');

// A CSP aceita cada script pelo hash. Mudou o script e não o _headers? A página
// abre, mas o script não roda, e nada avisa.
test('o _headers lista exatamente os scripts do HTML, e não há evento no HTML', () => {
  const politica = le('_headers').match(/script-src ([^;]*);/)[1].split(' ');
  const paginas = readdirSync(raiz).filter((f) => f.endsWith('.html'));
  const doHtml = paginas.flatMap((f) => [...le(f).matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`));
  assert.ok(doHtml.length);
  assert.deepEqual(politica.filter((x) => x.startsWith("'sha256-")).sort(), doHtml.sort(), `hashes certos para o _headers: ${doHtml.join(' ')}`);
  assert.ok(!politica.includes("'unsafe-inline'"));
  for (const f of paginas) assert.doesNotMatch(le(f).replace(/<script[\s\S]*?<\/script>/g, ''), /<[^>]+\son[a-z]+\s*=\s*["']|javascript:/i, f);
});
