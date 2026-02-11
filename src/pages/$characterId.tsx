import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, useTransition } from 'react'

export const Route = createFileRoute('/$characterId')({
  component: CharacterPage,
})

type Character = {
  id: string
  name: string
  imageUrl: string
  description: string
}

function CharacterPage() {
  const { characterId } = Route.useParams()

  const [character, setCharacter] = useState<Character | null>(null)
  const [isLoading, startTransition] = useTransition()

  useEffect(() => {
    startTransition(async () => {
      await fetch(`/api/character/${characterId}`)
        .then((r) => r.json())
        .then((r) => setCharacter(r))
    })
  }, [])

  return (
    <main className='grid md:place-items-center h-screen'>
      {isLoading && <div className='animate-bounce'>loading...</div>}

      {character && !isLoading && (
        <article className='p-5 shadow-md rounded-lg space-y-5 md:max-w-xl'>
          <div className='aspect-video overflow-hidden'>
            <img
              className='rounded-lg'
              src={character.imageUrl}
              alt={`Image for ${character.name}`}
            />
          </div>

          <div className='font-bold'>{character.name}</div>

          <div dangerouslySetInnerHTML={{ __html: character.description }}></div>
        </article>
      )}
    </main>
  )
}
