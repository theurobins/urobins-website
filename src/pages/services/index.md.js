// /services/index.md: the services hub's Markdown twin
import { servicesMd } from '../../lib/text.mjs';
export const GET = () => new Response(servicesMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
