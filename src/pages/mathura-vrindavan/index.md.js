// /mathura-vrindavan/index.md: the page's Markdown twin
import { localMd } from '../../lib/text.mjs';
export const GET = () => new Response(localMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
