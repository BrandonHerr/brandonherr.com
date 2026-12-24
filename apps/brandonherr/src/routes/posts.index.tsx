import { createFileRoute } from '@tanstack/react-router'
import { PostList } from '../components/PostList'
import { posts } from '../lib/posts'

export const Route = createFileRoute('/posts/')({
  head: () => ({
    meta: [{ title: 'Posts | Brandon Herr' }],
    links: [{ rel: 'canonical', href: 'https://brandonherr.com/posts' }],
  }),
  component: PostsIndex,
})

function PostsIndex() {
  return (
    <main className="m-16">
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
        Posts
      </h1>
      <p className="mt-6 leading-7">
        Notes on software, culture, and building things that matter.
      </p>
      <PostList posts={posts} />
    </main>
  )
}
