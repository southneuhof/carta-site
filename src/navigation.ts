const start = ['start', 'demos', 'build-a-module']

const sections = [
  {
    title: 'Guides',
    pages: ['guides/design-and-plan', 'guides/skills-and-prompts', 'guides/verify-and-review'],
  },
  {
    title: 'Technical docs',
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
  const guides = start.map(page)
  const groups = sections.map(({ title, pages }) => ({ title, links: pages.map(page) }))
  const pages = [...guides, ...groups.flatMap(group => group.links)]
  const navigation = [
    ...guides,
    ...groups,
    { title: 'GitHub', href: 'https://github.com/southneuhof/carta', icon: external },
  ]
  return { navigation, pages }
}
