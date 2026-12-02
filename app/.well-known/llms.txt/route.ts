import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'llms.txt');
    const content = await fs.readFile(filePath, 'utf8');

    return new Response(content, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  } catch (err) {
    console.error('[.well-known/llms.txt route error]', err);
    return new Response('# Event Point Ranchi\n\nWedding Mandaps, Stage Designs, Equipment & Catering.\nVisit https://event-point-ranchi.vercel.app/', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
