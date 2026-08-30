import type { Metadata } from 'next'
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { fetchNotes } from '@/lib/api/notes'
import type { NoteTag } from '@/types/note'
import { NOTEHUB_OG_IMAGE, SITE_BASE_URL } from '@/lib/seo'
import NotesClient from './Notes.client'

// Forces per-request rendering so SSR always reflects the current notes.
export const dynamic = 'force-dynamic'

const INITIAL_PAGE = 1
const INITIAL_SEARCH = ''
const NOTE_TAGS: NoteTag[] = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping']

interface NotesFilterPageProps {
  params: Promise<{
    slug: string[]
  }>
}

function isNoteTag(value: string): value is NoteTag {
  return (NOTE_TAGS as string[]).includes(value)
}

function resolveTag(slug: string[]): NoteTag | undefined {
  if (slug.length !== 1) {
    notFound()
  }

  const [segment] = slug

  if (segment === 'all') {
    return undefined
  }

  if (isNoteTag(segment)) {
    return segment
  }

  notFound()
}

export async function generateMetadata({
  params,
}: NotesFilterPageProps): Promise<Metadata> {
  const { slug } = await params
  const tag = resolveTag(slug)

  const label = tag ?? 'All'
  const title = `${label} notes | NoteHub`
  const description = tag
    ? `Browse notes tagged "${tag}" on NoteHub.`
    : 'Browse all your notes on NoteHub.'
  const url = `${SITE_BASE_URL}notes/filter/${slug.join('/')}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: [NOTEHUB_OG_IMAGE],
    },
  }
}

export default async function NotesFilterPage({
  params,
}: NotesFilterPageProps) {
  const { slug } = await params
  const tag = resolveTag(slug)

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['notes', INITIAL_PAGE, INITIAL_SEARCH, tag ?? 'all'],
    queryFn: () => fetchNotes(INITIAL_PAGE, INITIAL_SEARCH, tag),
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  )
}
