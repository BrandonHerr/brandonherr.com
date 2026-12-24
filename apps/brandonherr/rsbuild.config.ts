import { defineConfig } from '@rsbuild/core'
import { pluginMdx } from '@rsbuild/plugin-mdx'
import { pluginReact } from '@rsbuild/plugin-react'
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss'
import { tanstackStart } from '@tanstack/react-start/plugin/rsbuild'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'

export default defineConfig({
  server: { port: 3000 },
  plugins: [
    pluginReact(),
    pluginTailwindcss(),
    pluginMdx({
      mdxLoaderOptions: {
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
      },
    }),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true },
    }),
  ],
})
