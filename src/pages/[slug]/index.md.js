// /<service>/index.md: each service page's Markdown twin, with its case studies and guides
import { SERVICES } from '../../../content/site.mjs';
import { serviceMd } from '../../lib/text.mjs';
import { getPosts } from '../../lib/pages.mjs';
export const getStaticPaths = () => SERVICES.map((s) => ({ params: { slug: s.slug }, props: { s } }));
export const GET = async ({ props }) => new Response(serviceMd(props.s, await getPosts()), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
