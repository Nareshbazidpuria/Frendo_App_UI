import { ChatScreen } from '@/components/screens/chat-screen'

export default async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ChatScreen id={id} />
}
