// /solutions/<slug>/index.md: each solution page's Markdown twin (noindex in firebase.json)
import { SOLUTIONS } from '../../../../content/solutions.mjs';
import { solutionMd } from '../../../lib/text.mjs';
export const getStaticPaths = () => SOLUTIONS.map((s) => ({ params: { slug: s.slug }, props: { s } }));
export const GET = ({ props }) => new Response(solutionMd(props.s), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
