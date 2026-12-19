import type { APIRoute } from 'astro'
import { defaultSiteUrl } from '../lib/llms'
import { renderSetupMarkdown } from '../lib/setup-instructions'

export const GET: APIRoute = ({ site }) =>
  new Response(renderSetupMarkdown(site ?? defaultSiteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
