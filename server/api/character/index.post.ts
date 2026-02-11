import { defineEventHandler } from 'nitro/h3'
import { characters } from '../dummyData.ts'

export default defineEventHandler((event) => {
  return characters
})
