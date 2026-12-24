/// <reference types="@rsbuild/core/types" />

type MdxComponentMap = Record<
  string,
  import('react').ComponentType<Record<string, unknown>>
>

declare module '*.md' {
  import type { ComponentType } from 'react'

  const MDXComponent: ComponentType<{
    components?: MdxComponentMap
  }>
  export default MDXComponent
  export const frontmatter: Record<string, unknown>
}

declare module '*.mdx' {
  import type { ComponentType } from 'react'

  const MDXComponent: ComponentType<{
    components?: MdxComponentMap
  }>
  export default MDXComponent
  export const frontmatter: Record<string, unknown>
}
