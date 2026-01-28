export default ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
    // opcional:
    // options: { expiresIn: env('ADMIN_JWT_EXPIRES', '7d') },
  },

  apiToken: {
    // Obrigatório: lê de API_TOKEN_SALT no .env
    salt: env('API_TOKEN_SALT'),
  },

  app: {
    // garante que app.keys venha do env (se você usa APP_KEYS)
    keys: env.array('APP_KEYS', []),
  },
});
