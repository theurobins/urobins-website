// /solutions/index.md: the solutions index's Markdown twin
import { solutionsMd } from '../../lib/text.mjs';
export const GET = () => new Response(solutionsMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
