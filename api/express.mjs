import app from '../backend/src/app.js';

export default function handler(request, response) {
  const url = new URL(request.url, 'http://localhost');
  const ruta = url.searchParams.get('__arte_ruta');

  // Vercel reescribe la ruta pública a esta función.
  if (url.pathname === '/api/express' && ruta !== null) {
    url.searchParams.delete('__arte_ruta');
    request.url = `/api/${ruta}${url.search}`;
  }

  return app(request, response);
}
