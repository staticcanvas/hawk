/** Generates server-rendered tokens for framework fences Hugo's lexer cannot read. */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createStarryNight } from '@wooorm/starry-night';
import astro from '@wooorm/starry-night/source.astro';
import javascript from '@wooorm/starry-night/source.js';
import nunjucks from '@wooorm/starry-night/source.nunjucks';
import typescript from '@wooorm/starry-night/source.ts';
import tsx from '@wooorm/starry-night/source.tsx';
import html from '@wooorm/starry-night/text.html.basic';
import liquid from '@wooorm/starry-night/text.html.liquid';
import nunjucksHtml from '@wooorm/starry-night/text.html.nunjucks';
import { toHtml } from 'hast-util-to-html';

const languages = new Map([
  ['astro', astro.scopeName],
  ['liquid', liquid.scopeName],
  ['njk', nunjucksHtml.scopeName],
  ['nunjucks', nunjucksHtml.scopeName],
]);

/** Projects the highlighted HTML by language and source digest for Hugo's render hook. */
export async function generateFrameworkHighlights(projectRoot) {
  const contentRoot = join(projectRoot, 'docs/content');
  const highlighter = await createStarryNight([
    astro,
    javascript,
    typescript,
    tsx,
    html,
    liquid,
    nunjucks,
    nunjucksHtml,
  ]);
  const snippets = new Map();

  for (const file of readdirSync(contentRoot, { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith('.md')) continue;
    const lines = readFileSync(join(file.parentPath, file.name), 'utf8').split(/\r?\n/);
    let fence;
    for (const line of lines) {
      if (!fence) {
        const opening = line.match(/^( {0,3})(`{3,}|~{3,})[ \t]*([^\s`~]*)/);
        if (opening) {
          const [, indentation, marker, language] = opening;
          fence = {
            indentation: indentation.length,
            marker,
            language: language.toLowerCase(),
            lines: [],
          };
        }
        continue;
      }

      const closing = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/)?.[1];
      if (!closing?.startsWith(fence.marker)) {
        const indentation = Math.min(fence.indentation, line.match(/^ */)[0].length);
        fence.lines.push(line.slice(indentation));
        continue;
      }

      const scope = languages.get(fence.language);
      if (scope) {
        const code = fence.lines.join('\n');
        const key = createHash('sha256').update(`${fence.language}\n${code}`).digest('hex');
        snippets.set(key, toHtml(highlighter.highlight(code, scope)));
      }
      fence = undefined;
    }
  }

  const output = join(projectRoot, 'docs/data/framework_highlights.json');
  const sortedSnippets = Object.fromEntries([...snippets].sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(output, `${JSON.stringify(sortedSnippets, null, 2)}\n`);
  console.log(`Generated syntax highlighting for ${snippets.size} framework examples.`);
}
