/**
 * Helpers for safely isolating Adsterra ad HTML/script snippets inside
 * sandboxed iframes so document.write / atOptions scripts never conflict
 * with React rendering or sibling ad units.
 */

export function hasAdCode(code: string | undefined | null): boolean {
  if (!code) return false;
  return code.trim().length > 0;
}

export function buildAdsterraSrcDoc(rawAdHtml: string): string {
  const safeSnippet = rawAdHtml.trim();
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8" />',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    '  <style>',
    '    * { box-sizing: border-box; }',
    '    html, body { margin: 0; padding: 0; width: 100%; min-height: 100%; background: transparent; overflow: hidden; display: flex; align-items: center; justify-content: center; }',
    '  </style>',
    '</head>',
    '<body>',
    safeSnippet,
    '</body>',
    '</html>',
  ].join('\n');
}
