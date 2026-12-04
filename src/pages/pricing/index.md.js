// /pricing/index.md: the page's Markdown twin
import { pricingMd } from '../../lib/text.mjs';
export const GET = () => new Response(pricingMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
