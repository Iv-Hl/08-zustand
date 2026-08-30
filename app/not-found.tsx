import type { Metadata } from 'next'
import css from './Home.module.css'
import { NOTEHUB_OG_IMAGE, SITE_BASE_URL } from '@/lib/seo'

const TITLE = '404 - Page not found | NoteHub'
const DESCRIPTION =
  'The page you are looking for could not be found on NoteHub.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_BASE_URL,
    images: [NOTEHUB_OG_IMAGE],
  },
}

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  )
}
