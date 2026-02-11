import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()

  type Character = {
    id: string
    name: string
    imageUrl: string
    description: string
  }

  const [characters, setCharacters] = useState<Character[]>([])

  useEffect(() => {
    fetch('/api/character/all')
      .then((r) => r.json())
      .then((r) => setCharacters(r))
  }, [])

  const [displayedCharacters, setDisplayedCharacters] = useState<Character[]>([])

  useEffect(() => {
    setDisplayedCharacters(characters)
  }, [characters])

  function filterCharacters(query: string): void {
    if (!query) {
      setDisplayedCharacters(characters)
    }

    const filteredCharacters = characters.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()))

    setDisplayedCharacters(filteredCharacters)
  }

  async function navigateToCharacterPage(characterId: Character['id']): Promise<void> {
    await navigate({
      to: '/$characterId',
      params: {
        characterId,
      },
    })
  }

  return (
    <main className='p-5'>
      <search>
        <input
          className='border rounded-lg px-2 py-1 mb-10'
          placeholder='Search character'
          onChange={(e) => filterCharacters(e.target.value)}
        />
      </search>

      <ul className='grid md:grid-cols-3 gap-10'>
        {displayedCharacters.map((character) => (
          <li
            key={character.id}
            className='p-5 shadow-md rounded-lg space-y-5 cursor-pointer'
            onClick={() => navigateToCharacterPage(character.id)}
          >
            <div className='aspect-video overflow-hidden'>
              <img
                className='rounded-lg'
                src={character.imageUrl}
                alt={`Image for ${character.name}`}
              />
            </div>

            <div className='font-bold'>{character.name}</div>

            <div dangerouslySetInnerHTML={{ __html: character.description }}></div>
          </li>
        ))}
      </ul>
    </main>
  )
}
