/// <reference types="@rsbuild/core/types" />

declare module '*.md' {
  import type { ComponentType } from 'react'

  const MDXComponent: ComponentType<{
    components?: Record<string, ComponentType<any>>
  }>
  export default MDXComponent
  export const frontmatter: Record<string, unknown>
}

declare module '*.mdx' {
  import type { ComponentType } from 'react'

  const MDXComponent: ComponentType<{
    components?: Record<string, ComponentType<any>>
  }>
  export default MDXComponent
  export const frontmatter: Record<string, unknown>
}
