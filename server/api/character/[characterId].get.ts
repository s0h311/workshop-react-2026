import { defineEventHandler, getRouterParam } from 'nitro/h3'
import { characters } from '../dummyData.ts'

export default defineEventHandler(async (event) => {
  const characterId = getRouterParam(event, 'characterId')

  if (!characterId) {
    event.res.status = 400
    return
  }

  const character = characters.find(({ id }) => id === characterId)

  if (character) {
    return await new Promise((resolve) => setTimeout(() => resolve(character), 2_000))
  }

  event.res.status = 404
  return null
})
