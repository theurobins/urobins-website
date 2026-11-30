// /rss.xml: the blog as an RSS 2.0 feed, newest first (linked from every page's <head>)
import { rss } from '../lib/text.mjs';
import { getPosts, lastmodOf } from '../lib/pages.mjs';
export const GET = async () => new Response(rss(await getPosts(), await lastmodOf('/blog/')), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
