import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { mdxComponents } from '../components/mdx-components'
import { getPost } from '../lib/posts'

export const Route = createFileRoute('/posts/$slug')({
  loader: ({ params }) => {
    const post = getPost(params.slug)
    if (!post) throw notFound()
    return {
      slug: post.slug,
      frontmatter: post.frontmatter,
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.frontmatter.title ?? 'Post'} | Brandon Herr`,
      },
      {
        name: 'description',
        content: loaderData?.frontmatter.summary ?? '',
      },
    ],
    links: loaderData
      ? [
          {
            rel: 'canonical',
            href: `https://brandonherr.com/posts/${loaderData.slug}`,
          },
        ]
      : [],
  }),
  component: PostPage,
})

function PostPage() {
  const { slug } = Route.useParams()
  const post = getPost(slug)
  if (!post) return null

  const { Component } = post

  return (
    <main className="m-16">
      <p className="text-sm">
        <Link to="/posts" className="underline">
          Posts
        </Link>
      </p>
      <article className="mt-6">
        <p className="text-sm text-neutral-600">
          {post.frontmatter.date}
          {post.frontmatter.updated
            ? ` · Updated ${post.frontmatter.updated}`
            : null}
        </p>
        <h1 className="mt-2 scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          {post.frontmatter.title}
        </h1>
        {post.frontmatter.tags.length > 0 ? (
          <p className="mt-3 text-sm text-neutral-600">
            {post.frontmatter.tags.join(' · ')}
          </p>
        ) : null}
        <div className="mt-4 max-w-3xl">
          <Component components={mdxComponents} />
        </div>
      </article>
    </main>
  )
}
