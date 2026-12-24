import type { ComponentType } from 'react'

export type PostFrontmatter = {
  title: string
  slug?: string
  date: string
  updated?: string
  summary: string
  tags: string[]
  draft: boolean
  featured?: boolean
}

type MdxModule = {
  default: ComponentType<{
    components?: Record<string, ComponentType<Record<string, unknown>>>
  }>
  frontmatter?: Partial<PostFrontmatter>
}

export type Post = {
  slug: string
  frontmatter: PostFrontmatter
  Component: MdxModule['default']
}

const modules = import.meta.glob<MdxModule>('/content/posts/*.{md,mdx}', {
  eager: true,
})

function slugFromPath(path: string) {
  return path
    .split('/')
    .pop()!
    .replace(/\.mdx?$/, '')
}

function normalizeFrontmatter(
  path: string,
  raw: Partial<PostFrontmatter> | undefined,
): PostFrontmatter {
  return {
    title: String(raw?.title ?? slugFromPath(path)),
    slug: raw?.slug,
    date: String(raw?.date ?? ''),
    updated: raw?.updated,
    summary: String(raw?.summary ?? ''),
    tags: Array.isArray(raw?.tags) ? raw.tags.map(String) : [],
    draft: raw?.draft === true,
    featured: raw?.featured === true,
  }
}

const includeDrafts = import.meta.env.DEV

export const posts: Post[] = Object.entries(modules)
  .map(([path, mod]) => {
    const frontmatter = normalizeFrontmatter(path, mod.frontmatter)
    return {
      slug: frontmatter.slug || slugFromPath(path),
      frontmatter,
      Component: mod.default,
    }
  })
  .filter((post) => includeDrafts || !post.frontmatter.draft)
  .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date))

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function getRecentPosts(limit = 5) {
  return posts.slice(0, limit)
}
