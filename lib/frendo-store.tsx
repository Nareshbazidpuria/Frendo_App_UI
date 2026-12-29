'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useRouter } from 'next/navigation'
import {
  CHARACTERS,
  CHARACTER_MAP,
  DEFAULT_CHAT_IDS,
  DEFAULT_SAVED_IDS,
  GUEST_MESSAGE_LIMIT,
  type Character,
  type ChatMessage,
} from './frendo-data'

export type SignUpContext =
  | 'general'
  | 'chat'
  | 'call'
  | 'save'
  | 'create'
  | 'messages'
  | 'chats'

export type SignUpRequest = {
  mode: 'signup' | 'signin'
  title: string
  message: string
  context: SignUpContext
  redirect?: string
  secondaryLabel?: string
  onSecondary?: () => void
  onAuthed?: () => void
}

export type Account = { name: string; email: string; provider: 'email' | 'google' }

export type AuthDetails = { mode: 'signup' | 'signin'; name?: string; email: string }

type ToastPayload = { id: number; message: string }

type FrendoStore = {
  signedIn: boolean
  account: Account | null
  messagesLeft: number
  messagesByChar: Record<string, ChatMessage[]>
  chatIds: string[]
  savedIds: string[]
  createdCharacters: Character[]
  recentlyViewed: string[]
  activeCallId: string | null
  signUp: SignUpRequest | null
  toast: ToastPayload | null
  allCharacters: Character[]
  getCharacter: (id: string) => Character | undefined
  appendMessage: (charId: string, message: Omit<ChatMessage, 'id'>) => void
  addToChats: (charId: string) => void
  decrementMessagesLeft: () => void
  toggleSaved: (charId: string) => void
  addRecentlyViewed: (charId: string) => void
  createCharacter: (character: Character) => void
  openSignUp: (request: SignUpRequest) => void
  closeSignUp: () => void
  completeAuth: (details: AuthDetails) => string | null
  continueWithGoogle: () => string | null
  signOut: () => void
  startCall: (charId: string) => void
  endCall: (elapsedLabel?: string) => void
  showToast: (message: string) => void
  clearToast: (id: number) => void
}

const FrendoContext = createContext<FrendoStore | null>(null)

function buildInitialMessages(): Record<string, ChatMessage[]> {
  return CHARACTERS.reduce<Record<string, ChatMessage[]>>((acc, character) => {
    acc[character.id] = character.messages
    return acc
  }, {})
}

function nameFromEmail(email: string) {
  const local = email.split('@')[0] ?? ''
  const words = local.replace(/[._-]+/g, ' ').trim()
  if (!words) return 'Friend'
  return words.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function FrendoProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const [signedIn, setSignedIn] = useState(false)
  const [account, setAccount] = useState<Account | null>(null)
  const [messagesLeft, setMessagesLeft] = useState(GUEST_MESSAGE_LIMIT)
  const [messagesByChar, setMessagesByChar] =
    useState<Record<string, ChatMessage[]>>(buildInitialMessages)
  const [chatIds, setChatIds] = useState<string[]>(DEFAULT_CHAT_IDS)
  const [savedIds, setSavedIds] = useState<string[]>(DEFAULT_SAVED_IDS)
  const [createdCharacters, setCreatedCharacters] = useState<Character[]>([])
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([])
  const [activeCallId, setActiveCallId] = useState<string | null>(null)
  const [signUp, setSignUp] = useState<SignUpRequest | null>(null)
  const [toast, setToast] = useState<ToastPayload | null>(null)

  const allCharacters = useMemo(
    () => [...createdCharacters, ...CHARACTERS],
    [createdCharacters],
  )

  const getCharacter = useCallback(
    (id: string) => {
      const created = createdCharacters.find((character) => character.id === id)
      return created ?? CHARACTER_MAP[id]
    },
    [createdCharacters],
  )

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message })
  }, [])

  const clearToast = useCallback((id: number) => {
    setToast((current) => (current && current.id === id ? null : current))
  }, [])

  const openSignUp = useCallback((request: SignUpRequest) => {
    setSignUp(request)
  }, [])

  const closeSignUp = useCallback(() => {
    setSignUp(null)
  }, [])

  function appendMessage(charId: string, message: Omit<ChatMessage, 'id'>) {
    const id = `${charId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setMessagesByChar((current) => ({
      ...current,
      [charId]: [...(current[charId] ?? []), { ...message, id }],
    }))
  }

  function addToChats(charId: string) {
    setChatIds((current) =>
      current.includes(charId) ? current : [charId, ...current],
    )
  }

  function decrementMessagesLeft() {
    setMessagesLeft((current) => Math.max(0, current - 1))
  }

  function toggleSaved(charId: string) {
    const isSaved = savedIds.includes(charId)
    if (!signedIn) {
      openSignUp({
        mode: 'signup',
        context: 'save',
        title: 'Keep the characters you love',
        message:
          'Create your free account to save favourites and find them again whenever you need them.',
        onAuthed: () => {
          setSavedIds((current) =>
            current.includes(charId) ? current : [...current, charId],
          )
          showToast('Saved to your characters.')
        },
      })
      return
    }
    setSavedIds((current) =>
      isSaved ? current.filter((id) => id !== charId) : [...current, charId],
    )
    showToast(isSaved ? 'Removed from saved.' : 'Saved to your characters.')
  }

  function addRecentlyViewed(charId: string) {
    setRecentlyViewed((current) => {
      if (current[0] === charId) return current
      return [charId, ...current.filter((id) => id !== charId)].slice(0, 6)
    })
  }

  function createCharacter(character: Character) {
    setCreatedCharacters((current) => [
      character,
      ...current.filter((item) => item.id !== character.id),
    ])
    setMessagesByChar((current) => ({
      ...current,
      [character.id]: character.messages,
    }))
    setChatIds((current) => [
      character.id,
      ...current.filter((id) => id !== character.id),
    ])
    setSavedIds((current) =>
      current.includes(character.id) ? current : [character.id, ...current],
    )
    showToast(`${character.name} is ready.`)
  }

  function completeAuth(details: AuthDetails) {
    const request = signUp
    const email = details.email.trim()
    const fullName = details.name?.trim() || nameFromEmail(email)
    const firstName = fullName.split(/\s+/)[0] || 'Friend'
    setAccount({ name: fullName, email, provider: 'email' })
    setSignedIn(true)
    setSignUp(null)
    showToast(
      details.mode === 'signin'
        ? `Welcome back, ${firstName}.`
        : `Welcome to Frendo, ${firstName}.`,
    )
    request?.onAuthed?.()
    return request?.redirect ?? null
  }

  // Prototype auth: stands in for the Google OAuth popup with the demo Google profile.
  function continueWithGoogle() {
    const request = signUp
    setAccount({ name: 'Alex Rivera', email: 'alex.rivera@gmail.com', provider: 'google' })
    setSignedIn(true)
    setSignUp(null)
    showToast('Signed in with Google as Alex.')
    request?.onAuthed?.()
    return request?.redirect ?? null
  }

  function signOut() {
    setSignedIn(false)
    setAccount(null)
    setActiveCallId(null)
    setSignUp(null)
    setMessagesLeft(GUEST_MESSAGE_LIMIT)
    router.push('/')
    showToast('Signed out. Exploring as guest.')
  }

  function startCall(charId: string) {
    if (!signedIn) {
      openSignUp({
        mode: 'signup',
        context: 'call',
        title: 'Hear their voice',
        message:
          'Voice calls are available with a free account. Meet your companions the way you imagined.',
      })
      return
    }
    setActiveCallId(charId)
  }

  function endCall(elapsedLabel?: string) {
    setActiveCallId(null)
    if (elapsedLabel) {
      showToast(`Call ended · ${elapsedLabel}`)
    }
  }

  const value: FrendoStore = {
    signedIn,
    account,
    messagesLeft,
    messagesByChar,
    chatIds,
    savedIds,
    createdCharacters,
    recentlyViewed,
    activeCallId,
    signUp,
    toast,
    allCharacters,
    getCharacter,
    appendMessage,
    addToChats,
    decrementMessagesLeft,
    toggleSaved,
    addRecentlyViewed,
    createCharacter,
    openSignUp,
    closeSignUp,
    completeAuth,
    continueWithGoogle,
    signOut,
    startCall,
    endCall,
    showToast,
    clearToast,
  }

  return <FrendoContext.Provider value={value}>{children}</FrendoContext.Provider>
}

export function useFrendo() {
  const context = useContext(FrendoContext)
  if (!context) {
    throw new Error('useFrendo must be used within a FrendoProvider')
  }
  return context
}
