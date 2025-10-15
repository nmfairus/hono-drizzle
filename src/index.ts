import { Hono } from 'hono'
import db from './db.js'
import { usersTable } from './db/schema';

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/users', async (c) => {
  const users = await db.select().from(usersTable);
  return c.json(users)
})

app.post('/users', async (c) => {
  const body = await c.req.json<{ name: string; age: number; email: string }>();

  // Validation ringkas
  if (!body.name || !body.email || !body.age) {
    return c.json({ error: 'Missing required fields' }, 400);
  }

  try {
    const result = await db.insert(usersTable).values({
      name: body.name,
      age: body.age,
      email: body.email,
    }).returning();

    return c.json({ message: 'User created', user: result[0] }, 201);
  } catch (error: any) {
    console.error('Insert error:', error);
    return c.json({ error: 'Failed to create user', details: error.message }, 500);
  }
});


export default app
