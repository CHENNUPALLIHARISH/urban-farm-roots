import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Serve static files from /browser
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

// Handle all other requests by rendering the Angular application
app.use('/**', (req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "connect-src 'self' http://localhost:3000 ws://localhost:3000",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self' data:",
    ].join('; ')
  );

  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

// Start the server if this module is the main entry point
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 3000;
  const httpServer = http.createServer(app);

  // Attach Socket.IO to the same server
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: 'http://localhost:4200', // Angular dev server
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('✅ User connected:', socket.id);
    socket.emit('welcomeEvent', { msg: 'Hello from SSR backend!' });
    socket.on('frontendEvent', (data) => {
      console.log('📩 Received from Angular:', data);
    });
  });

  httpServer.listen(port, () => {
    console.log(`🚀 SSR + Socket.IO server running at http://localhost:${port}`);
  });
}

export const reqHandler = createNodeRequestHandler(app);
