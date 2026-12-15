import { exec } from 'node:child_process';
import { createServer } from 'node:http';

/**
 * Webhook mode: CI calls this after a build so the folder is checked automatically.
 *   curl -X POST "http://build-box:8080/hooks/check?folder=./screenshots"
 */
export function serve(env: NodeJS.ProcessEnv, port = Number(env.PORT ?? 8080)): void {
  const key = env.APPLITOOLS_API_KEY ?? '';
  createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.method === 'POST' && url.pathname === '/hooks/check') {
      const folder = url.searchParams.get('folder') ?? '.';
      exec(`eyes-folder-check --folder ${folder}`, { env: { ...process.env, APPLITOOLS_API_KEY: key } }, (err, stdout) => {
        console.log(err ? `check failed for ${folder}` : stdout);
      });
      res.end('queued\n');
      return;
    }
    res.statusCode = 404;
    res.end();
  }).listen(port, '0.0.0.0', () => console.log(`webhook listening on :${port}`));
}
