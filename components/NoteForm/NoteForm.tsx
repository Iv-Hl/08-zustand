'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createNote } from '@/lib/api/notes'
import { useNoteStore } from '@/lib/store/noteStore'
import type { NoteTag } from '@/types/note'
import css from './NoteForm.module.css'

const NOTE_TAGS: NoteTag[] = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping']
const MIN_TITLE_LENGTH = 3

function isNoteTag(value: string): value is NoteTag {
  return (NOTE_TAGS as string[]).includes(value)
}

export default function NoteForm() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const draft = useNoteStore((state) => state.draft)
  const setDraft = useNoteStore((state) => state.setDraft)
  const clearDraft = useNoteStore((state) => state.clearDraft)
  const hasHydrated = useNoteStore((state) => state.hasHydrated)

  const [titleError, setTitleError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      clearDraft()
      await queryClient.invalidateQueries({ queryKey: ['notes'] })
      router.push('/notes/filter/all')
    },
  })

  const formAction = (formData: FormData) => {
    if (mutation.isPending) {
      return
    }

    const title = String(formData.get('title') ?? '').trim()
    const content = String(formData.get('content') ?? '')
    const tagValue = String(formData.get('tag') ?? '')
    const tag = isNoteTag(tagValue) ? tagValue : 'Todo'

    if (title.length < MIN_TITLE_LENGTH) {
      setTitleError(
        `Title must be at least ${MIN_TITLE_LENGTH} characters long.`,
      )
      return
    }

    setTitleError(null)
    mutation.mutate({ title, content, tag })
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <form
      key={hasHydrated ? 'hydrated' : 'ssr'}
      className={css.form}
      action={formAction}
    >
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          defaultValue={draft.title}
          onChange={(event) => setDraft({ title: event.target.value })}
          minLength={3}
          maxLength={50}
          required
        />
        {titleError && (
          <span className={css.error} role="alert">
            {titleError}
          </span>
        )}
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          defaultValue={draft.content}
          onChange={(event) => setDraft({ content: event.target.value })}
          maxLength={500}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          defaultValue={draft.tag}
          onChange={(event) => setDraft({ tag: event.target.value as NoteTag })}
          required
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      {mutation.isError && (
        <span className={css.error} role="alert">
          {mutation.error.message}
        </span>
      )}

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={css.submitButton}
          disabled={mutation.isPending}
        >
          Create note
        </button>
      </div>
    </form>
  )
}
