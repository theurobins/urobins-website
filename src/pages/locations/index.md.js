// /locations/index.md: the hub's Markdown twin
import { hubMd } from '../../lib/locations-md.mjs';
export const GET = () => new Response(hubMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
