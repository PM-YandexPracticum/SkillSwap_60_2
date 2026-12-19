import { expect, it } from 'vitest'
import credentials from '../../public/db/credentials.json'
import users from '../../public/db/users.json'

it('каждому пользователю соответствует ровно одна учётная запись', () => {
  const userIds = users.map((user) => user.id)
  const credentialIds = credentials.map((entry) => entry.userId)

  expect(new Set(credentialIds).size).toBe(credentials.length)
  expect(credentialIds.sort()).toEqual(userIds.sort())

  for (const { password } of credentials) {
    expect(password).toMatch(/\S/)
  }
})
