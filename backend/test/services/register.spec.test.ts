import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../../src/app'

describe('POST /api/register', () => {
 it('should return 409 if email already exists', async () => {
  const user = {
    name: 'Jane Doe',
    email: 'jane@test.com',
    password: '123456',
  }

  await request(app).post('/api/register').send(user)

  const response = await request(app)
    .post('/api/register')
    .send(user)

  expect(response.status).toBe(409)
})

})
