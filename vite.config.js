import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Runs the Vercel function under `npm run dev`. Messages are only sent when .env.local has RESEND_API_KEY.
function localApi() {
  return {
    name: 'local-api', apply: 'serve',
    configureServer(server) {
      const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = loadEnv(server.config.mode, server.config.root, '');
      for (const [key, value] of Object.entries({ RESEND_API_KEY, CONTACT_TO, CONTACT_FROM })) if (value) process.env[key] = value;
      server.middlewares.use('/api/contact', async (request, response) => {
        const { POST } = await server.ssrLoadModule('/api/contact.js');
        const chunks = [];
        for await (const chunk of request) chunks.push(chunk);
        const result = request.method === 'POST'
          ? await POST(new Request(`http://${request.headers.host}/api/contact/`, { method: 'POST', headers: request.headers, body: Buffer.concat(chunks) }))
          : new Response(null, { status: 405 });
        response.writeHead(result.status, Object.fromEntries(result.headers)).end(await result.text());
      });
    },
  };
}

export default defineConfig({ plugins: [react(), localApi()] });
