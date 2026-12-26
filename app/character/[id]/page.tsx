import { CharacterProfileScreen } from '@/components/screens/character-profile-screen'

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CharacterProfileScreen id={id} />
}
