import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import type { ReactNode } from 'react'
import appCss from '../styles.css?url'
import { site } from '../lib/site'

const GTM_ID = 'GTM-KN4NKTPH'
const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: site.title },
      { name: 'description', content: site.description },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
    scripts: [{ children: gtmScript }],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <header className="mx-16 mt-10 flex items-center justify-between gap-6">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            {site.name}
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="hover:underline"
            >
              Home
            </Link>
            <Link to="/posts" className="hover:underline">
              Posts
            </Link>
          </nav>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="m-16">
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight">
        Page not found
      </h1>
      <p className="mt-6 leading-7">
        Sorry, that page does not exist.{' '}
        <Link to="/" className="underline">
          Go home
        </Link>
        .
      </p>
    </main>
  )
}
