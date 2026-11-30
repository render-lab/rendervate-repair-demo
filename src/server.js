import { createServer } from 'node:http';
import { parseLabels } from './labels.js';

createServer((request, response) => {
  if (request.url === '/healthz') {
    response.writeHead(200).end('ok');
    return;
  }
  try {
    const labels = parseLabels({ service: 'repair-demo', platform: 'render' });
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(labels));
  } catch {
    response.writeHead(500).end('Unable to read application labels');
  }
}).listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
