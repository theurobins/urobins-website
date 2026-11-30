// /privacy-policy/index.md: the privacy policy's Markdown twin
import { legalMd } from '../../lib/text.mjs';
export const GET = () => new Response(legalMd('privacy'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
