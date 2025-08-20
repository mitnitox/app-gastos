import 'dotenv/config'; // <-- Agrega esto al inicio

import Fastify from 'fastify';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const app = Fastify();

app.register(import('@fastify/formbody')); // Para parsear el body

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

app.get('/health', async () => ({ ok: true }));

app.post('/expenses', async (req, reply) => {
  const schema = z.object({
    category_id: z.string().uuid().optional(),
    amount: z.number().positive(),
    description: z.string().optional(),
    spent_at: z.string().datetime().optional(),
    user_id: z.string().uuid(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return reply.code(400).send(parsed.error);

  const { data, error } = await supabase.from('expenses').insert(parsed.data).select().single();
  if (error) return reply.code(400).send({ error: error.message });
  return data;
});

app.listen({ port: process.env.PORT ? Number(process.env.PORT) : 3000, host: '0.0.0.0' })
  .then(() => console.log('API corriendo'))
  .catch(err => {
    console.error('Error al iniciar el servidor:', err);
    process.exit(1);
  });