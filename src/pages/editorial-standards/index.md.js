// /editorial-standards/index.md: the page's Markdown twin
import { editorialMd } from '../../lib/text.mjs';
export const GET = () => new Response(editorialMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
