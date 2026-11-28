import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'portfolio-home-'));
try {
  const bundle = join(directory, 'home.cjs');
  await build({
    stdin: {
      contents: `
        import { renderToStaticMarkup } from 'react-dom/server';
        import { StaticRouter } from 'react-router-dom/server';
        import App from './src/App';

        export default renderToStaticMarkup(<StaticRouter location="/"><App /></StaticRouter>);
      `,
      loader: 'tsx',
      resolveDir: process.cwd(),
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
    outfile: bundle,
  });
  const home = createRequire(import.meta.url)(bundle).default;
  const shell = readFileSync('dist/index.html', 'utf8');
  const emptyRoot = '<div id="root"></div>';

  if (!shell.includes(emptyRoot) || !home.includes('<h1>Anest Petollari</h1>')) {
    throw new Error('Could not render the portfolio homepage into the Vite HTML shell.');
  }

  writeFileSync('dist/spa.html', shell);
  writeFileSync('dist/index.html', shell.replace(emptyRoot, () => `<div id="root">${home}</div>`));
} finally {
  rmSync(directory, { recursive: true, force: true });
}
