import { Link } from '@tanstack/react-router'
import type { Post } from '../lib/posts'

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="mt-6 leading-7">No posts published yet.</p>
  }

  return (
    <ul className="mt-6 space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <p className="text-sm text-neutral-600">{post.frontmatter.date}</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            <Link
              to="/posts/$slug"
              params={{ slug: post.slug }}
              className="hover:underline"
            >
              {post.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-2 leading-7">{post.frontmatter.summary}</p>
          {post.frontmatter.tags.length > 0 ? (
            <p className="mt-2 text-sm text-neutral-600">
              {post.frontmatter.tags.join(' · ')}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
