import type { Metadata } from 'next'
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query'
import { fetchNoteById } from '@/lib/api/notes'
import { NOTEHUB_OG_IMAGE, SITE_BASE_URL } from '@/lib/seo'
import NoteDetailsClient from './NoteDetails.client'

const MAX_DESCRIPTION_LENGTH = 160

interface NoteDetailsPageProps {
  params: Promise<{
    id: string
  }>
}

function buildNoteDescription(content: string): string {
  const normalized = content.replace(/\s+/g, ' ').trim()

  if (normalized.length <= MAX_DESCRIPTION_LENGTH) {
    return normalized
  }

  return `${normalized.slice(0, MAX_DESCRIPTION_LENGTH).trimEnd()}…`
}

const NOTE_NOT_FOUND_TITLE = 'Note not found | NoteHub'
const NOTE_NOT_FOUND_DESCRIPTION =
  'The note you are looking for could not be found on NoteHub.'

export async function generateMetadata({
  params,
}: NoteDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const url = `${SITE_BASE_URL}notes/${id}`

  try {
    const note = await fetchNoteById(id)

    const title = `${note.title} | NoteHub`
    const description = buildNoteDescription(note.content)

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
  } catch {
    return {
      title: NOTE_NOT_FOUND_TITLE,
      description: NOTE_NOT_FOUND_DESCRIPTION,
      openGraph: {
        title: NOTE_NOT_FOUND_TITLE,
        description: NOTE_NOT_FOUND_DESCRIPTION,
        url,
        images: [NOTEHUB_OG_IMAGE],
      },
    }
  }
}

export default async function NoteDetailsPage({
  params,
}: NoteDetailsPageProps) {
  const { id } = await params

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  )
}
