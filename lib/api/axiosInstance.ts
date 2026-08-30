import axios from 'axios'

const NOTEHUB_BASE_URL = 'https://notehub-public.goit.study/api'

const MISSING_TOKEN_MESSAGE =
  'NoteHub API token is not configured. Set NEXT_PUBLIC_NOTEHUB_TOKEN before calling the NoteHub API.'

export const notehubApi = axios.create({
  baseURL: NOTEHUB_BASE_URL,
})

notehubApi.interceptors.request.use((config) => {
  const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN

  if (!token) {
    throw new Error(MISSING_TOKEN_MESSAGE)
  }

  config.headers.set('Authorization', `Bearer ${token}`)

  return config
})
