export const startIcon = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM16 8l-2 6-6 2 2-6 6-2Z'

const topLevelPages = [
  { id: 'start', icon: startIcon },
  { id: 'demos', icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 8h18m-11 3 5 3-5 3Z' },
  { id: 'build-a-module', icon: 'm12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5m-9 5v8M7.5 5.5l9 5' },
]

const sections = [
  {
    title: 'Guides',
    icon: 'M12 5v15M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1m0-15c3-2 7-2 9-1v15c-3-1-6-1-9 1',
    pages: ['guides/design-and-plan', 'guides/skills-and-prompts', 'guides/verify-and-review'],
  },
  {
    title: 'Technical docs',
    icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM7 9l3 3-3 3m6 0h4',
    pages: ['how-carta-works', 'guides/configure-and-deploy', 'reference/commands'],
  },
]

const external = 'M5 19 18 6M6 6h12v12'
const pageTitles: Record<string, string> = {
  demos: 'Live demos',
}

export function docsNavigation(titles: Record<string, string>) {
  const allTitles = { ...pageTitles, ...titles }
  const page = (id: string) => {
    if (!allTitles[id]) throw new Error(`Missing guide: ${id}`)
    return { id, href: id === 'start' ? '/docs/' : `/docs/${id}/`, title: allTitles[id] }
  }
  const rootLinks = topLevelPages.map(({ id, icon }) => ({ ...page(id), icon }))
  const groups = sections.map(({ title, icon, pages }) => ({ title, icon, links: pages.map(page) }))
  const pages = [...rootLinks, ...groups.flatMap(group => group.links)]
  const navigation = [
    ...rootLinks,
    ...groups,
    { title: 'GitHub', href: 'https://github.com/southneuhof/carta', icon: external },
  ]
  return { navigation, pages }
}
