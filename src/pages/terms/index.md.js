// /terms/index.md: the terms of use's Markdown twin
import { legalMd } from '../../lib/text.mjs';
export const GET = () => new Response(legalMd('terms'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
