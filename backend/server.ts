/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { connectDatabase } from './database';
import apiRouter from './routes/api';

// Load environment variables from .env
dotenv.config();

async function startServer() {
  const app = express();
  const basePort = Number(process.env.PORT) || 3000;

  // Initialize and connect database
  await connectDatabase();

  // Configure middleware for parsing request bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Register REST API Router
  app.use('/api', apiRouter);

  // Serve static images directly from public directory (useful fallback)
  app.use('/images', express.static(path.join(process.cwd(), 'public/images')));

  // Configure Vite dev server middleware in development mode
  if (process.env.NODE_ENV !== 'production') {
    console.log('Configuring Vite dev server middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve optimized client assets
    console.log('Running in production mode. Serving compiled static assets...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    
    // Fallback for Single Page App (SPA) routes
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const startListening = (port: number) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`Full-stack server booting successfully.`);
      console.log(`Server local URL: http://localhost:${port}`);
      if (port !== basePort) {
        console.log(`Port ${basePort} was busy; running on alternate port ${port}.`);
      }
    });

    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE') {
        const nextPort = port + 1;
        if (port === basePort) {
          console.warn(`Port ${port} is already in use. Trying port ${nextPort} instead...`);
          startListening(nextPort);
          return;
        }
      }
      console.error('Server startup failed:', error);
      process.exit(1);
    });
  };

  startListening(basePort);
}

startServer().catch((error) => {
  console.error('Fatal error encountered during server boot:', error);
});
