'use client'

import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useDebouncedCallback } from 'use-debounce'
import Link from 'next/link'
import { fetchNotes } from '@/lib/api/notes'
import type { NoteTag } from '@/types/note'
import SearchBox from '@/components/SearchBox/SearchBox'
import NoteList from '@/components/NoteList/NoteList'
import Pagination from '@/components/Pagination/Pagination'
import css from './NotesPage.module.css'

const SEARCH_DEBOUNCE_MS = 300

interface NotesClientProps {
  tag?: NoteTag
}

export default function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Tracks the tag from the previous render so page can be reset to 1
  // during render (per React docs) instead of via a setState-in-effect.
  const [activeTag, setActiveTag] = useState(tag)
  if (tag !== activeTag) {
    setActiveTag(tag)
    setPage(1)
  }

  const updateDebouncedSearch = useDebouncedCallback((value: string) => {
    setDebouncedSearch(value.trim())
    setPage(1)
  }, SEARCH_DEBOUNCE_MS)

  const handleSearch = (value: string) => {
    setSearch(value)
    updateDebouncedSearch(value)
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', page, debouncedSearch, tag ?? 'all'],
    queryFn: () => fetchNotes(page, debouncedSearch, tag),
    placeholderData: keepPreviousData,
  })

  const notes = data?.notes ?? []
  const totalPages = data?.totalPages ?? 0

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={search} onSearch={handleSearch} />

        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            currentPage={page}
            onPageChange={setPage}
          />
        )}

        <Link href="/notes/action/create" className={css.button}>
          Create note +
        </Link>
      </header>

      {isLoading && <p role="status">Loading notes...</p>}
      {isError && <p role="alert">Something went wrong. Please try again.</p>}

      {!isLoading && !isError && notes.length === 0 && <p>No notes found.</p>}

      {notes.length > 0 && <NoteList notes={notes} />}
    </div>
  )
}
