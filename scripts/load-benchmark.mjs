// Run after npm run build. Each pair starts in a fresh Chrome profile.
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { cpus } from 'node:os';

const runs = Number(process.argv[2] ?? 5);
if (!Number.isSafeInteger(runs) || runs < 1) throw Error('Expected a positive run count');
const query = process.argv[3] ?? '';
const server = await preview({ preview: { host: '127.0.0.1', open: false, port: 0 } });
const results = { fresh: [], reload: [] };
try {
  console.log(cpus()[0].model);
  for (let i = 0; i < runs; i++) {
    const browser = await chromium.launch({
      channel: 'chrome', headless: true,
      args: ['--headless=new', '--use-angle=d3d11', '--enable-gpu']
    });
    try {
      const page = await browser.newPage({viewport:{width:1920,height:1080}, deviceScaleFactor:1});
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));
      page.on('console', msg => {
        if (msg.type() === 'error' || msg.text().includes('Tile worker unavailable')) errors.push(msg.text());
      });
      await page.addInitScript(() => {
        const timings = [];
        const observer = new MutationObserver(() => {
          const status = document.getElementById('loader-status')?.textContent;
          if (status && status !== timings.at(-1)?.status) {
            timings.push({ms: Math.round(performance.now()), status});
          }
          if (!document.getElementById('loader')?.classList.contains('done')) return;
          observer.disconnect();
          const gl = document.querySelector('#scene-canvas').getContext('webgl2');
          // Wait for actual GPU work, including the first reflection and post passes.
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
          window.loadReport = {
            ms: Math.round(performance.now()), timings,
            gpu: gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),
            error: gl.getError() || gl.isContextLost()
          };
        });
        observer.observe(document, {subtree:true, childList:true, attributes:true});
      });
      for (const kind of ['fresh', 'reload']) {
        if (kind === 'fresh') await page.goto(server.resolvedUrls.local[0] + query);
        else await page.reload();
        await page.waitForFunction(() => window.loadReport, null, {timeout:120000});
        const report = await page.evaluate(() => window.loadReport);
        if (report.error || errors.length || /SwiftShader|llvmpipe|WARP|Basic Render Driver/i.test(report.gpu)) {
          throw Error(JSON.stringify({report, errors}));
        }
        if (!i && kind === 'fresh') console.log(browser.version(), report.gpu);
        if (!i) console.table(report.timings);
        results[kind].push(report.ms);
        console.log(kind, i + 1, report.ms);
      }
    } finally {
      await browser.close();
    }
  }
  for (const [kind, values] of Object.entries(results)) {
    const sorted = values.toSorted((a,b) => a-b);
    console.log(kind, 'median ms', (sorted[Math.floor((runs-1)/2)] + sorted[Math.floor(runs/2)]) / 2);
  }
} finally {
  await server.close();
}
