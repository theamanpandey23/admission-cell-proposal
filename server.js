process.env.NODE_ENV = 'production';

const { createServer } = require('node:http');
const next = require('next');

async function start() {
  const app = next({ dev: false, dir: __dirname });
  await app.prepare();

  const handle = app.getRequestHandler();
  createServer((req, res) => handle(req, res)).listen(process.env.PORT || 3000);
}

start().catch((error) => {
  console.error('Next.js startup failed', error);
  process.exit(1);
});
