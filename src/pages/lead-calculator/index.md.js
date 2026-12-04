// /lead-calculator/index.md: the page's Markdown twin
import { calcMd } from '../../lib/text.mjs';
export const GET = () => new Response(calcMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
