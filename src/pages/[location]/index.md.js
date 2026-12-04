// /<location>/index.md: each location page's Markdown twin
import { TEMPLATE_LOCATIONS } from '../../../content/locations.mjs';
import { locationMd } from '../../lib/locations-md.mjs';

export function getStaticPaths() {
  return TEMPLATE_LOCATIONS.map((l) => ({ params: { location: l.slug }, props: { l } }));
}
export const GET = ({ props }) => new Response(locationMd(props.l), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
