import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../../src/app'

describe('Auth Routes', () => {
  it('should not login with invalid credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({
        email: 'fake@email.com',
        password: 'wrong-password',
      })

    expect(response.status).toBe(401)
  })
})
