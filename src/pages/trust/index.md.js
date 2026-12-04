// /trust/index.md: the page's Markdown twin
import { trustMd } from '../../lib/text.mjs';
export const GET = () => new Response(trustMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
