import { fileURLToPath } from 'node:url';
import express from 'express';
import app from './app.js';

if (process.env.NODE_ENV === 'production') {
  const carpetaWeb = fileURLToPath(new URL('../../frontend/dist/', import.meta.url));
  const index = fileURLToPath(new URL('../../frontend/dist/index.html', import.meta.url));

  app.use(express.static(carpetaWeb));
  app.get(['/', '/talleres', '/talleres/{*ruta}', '/comprobante', '/organizador'], (_request, response) => {
    return response.sendFile(index);
  });
}

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API lista en el puerto ${port}`));
