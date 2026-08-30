import type { Note, NoteTag } from '@/types/note'
import { notehubApi } from './axiosInstance'

interface FetchNotesResponse {
  notes: Note[]
  totalPages: number
}

export interface CreateNoteData {
  title: string
  content: string
  tag: NoteTag
}

const NOTES_PER_PAGE = 12

export async function fetchNotes(
  page: number,
  search: string,
  tag?: NoteTag,
): Promise<FetchNotesResponse> {
  const response = await notehubApi.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage: NOTES_PER_PAGE,
      search,
      ...(tag ? { tag } : {}),
    },
  })

  return response.data
}

export async function fetchNoteById(noteId: string): Promise<Note> {
  const response = await notehubApi.get<Note>(`/notes/${noteId}`)

  return response.data
}

export async function createNote(note: CreateNoteData): Promise<Note> {
  const response = await notehubApi.post<Note>('/notes', note)

  return response.data
}

export async function deleteNote(noteId: string): Promise<Note> {
  const response = await notehubApi.delete<Note>(`/notes/${noteId}`)

  return response.data
}
