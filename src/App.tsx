export default function App() {
  type Character = {
    id: string
    name: string
    imageUrl: string
    description: string
  }

  const characters: Character[] = [
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Harry Potter',
      imageUrl: 'https://example.com/images/harry.jpg',
      description: 'The Boy Who Lived. A brave and loyal Gryffindor who defeated Lord Voldemort.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440002',
      name: 'Hermione Granger',
      imageUrl: 'https://example.com/images/hermione.jpg',
      description: 'One of Harry’s best friends. Exceptionally intelligent, resourceful, and skilled in magic.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      name: 'Ron Weasley',
      imageUrl: 'https://example.com/images/ron.jpg',
      description: 'Harry’s loyal best friend. A Gryffindor known for his humor, bravery, and love of chess.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440004',
      name: 'Albus Dumbledore',
      imageUrl: 'https://example.com/images/dumbledore.jpg',
      description: 'The wise and powerful Headmaster of Hogwarts and mentor to Harry.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440005',
      name: 'Severus Snape',
      imageUrl: 'https://example.com/images/snape.jpg',
      description: 'The complex Potions Master with a mysterious past and enduring loyalty to Lily Potter.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440006',
      name: 'Lord Voldemort',
      imageUrl: 'https://example.com/images/voldemort.jpg',
      description: 'The Dark Lord who sought immortality and power over the wizarding world.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440007',
      name: 'Draco Malfoy',
      imageUrl: 'https://example.com/images/draco.jpg',
      description: 'A Slytherin student and rival to Harry, struggling with family expectations.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440008',
      name: 'Rubeus Hagrid',
      imageUrl: 'https://example.com/images/hagrid.jpg',
      description: 'The gentle half-giant Keeper of Keys and Grounds at Hogwarts with a love for magical creatures.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440009',
      name: 'Sirius Black',
      imageUrl: 'https://example.com/images/sirius.jpg',
      description: 'Harry’s godfather, wrongfully imprisoned in Azkaban and fiercely loyal to his friends.',
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440010',
      name: 'Luna Lovegood',
      imageUrl: 'https://example.com/images/luna.jpg',
      description: 'An eccentric and kind-hearted Ravenclaw who believes in extraordinary creatures.',
    },
  ]

  return <ul></ul>
}
