'use client'

import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { fetchNoteById } from '@/lib/api/notes'
import Modal from '@/components/Modal/Modal'
import css from './NotePreview.module.css'

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

interface NotePreviewClientProps {
  id: string
}

export default function NotePreviewClient({ id }: NotePreviewClientProps) {
  const router = useRouter()

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  })

  const handleClose = () => {
    router.back()
  }

  return (
    <Modal onClose={handleClose}>
      <div className={css.container}>
        <div className={css.item}>
          {isLoading && <p>Loading, please wait...</p>}

          {!isLoading && (isError || !note) && <p>Something went wrong.</p>}

          {!isLoading && note && (
            <>
              <div className={css.header}>
                <h2>{note.title}</h2>
                <button
                  type="button"
                  className={css.backBtn}
                  onClick={handleClose}
                >
                  Close
                </button>
              </div>
              <p className={css.tag}>{note.tag}</p>
              <p className={css.content}>{note.content}</p>
              <p className={css.date}>
                Created: {dateFormatter.format(new Date(note.createdAt))} (UTC)
              </p>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
