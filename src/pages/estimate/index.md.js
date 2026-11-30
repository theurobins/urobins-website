// /estimate/index.md: the estimator's Markdown twin, with every range it can show
import { estimateMd } from '../../lib/text.mjs';
export const GET = () => new Response(estimateMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
