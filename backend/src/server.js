import { app } from './app.js';
import { logger } from './utils/logger.js';

if (!process.env.JWT_SECRET) {
  logger.error('JWT_SECRET manquant : copie .env.example en .env et remplis-le')
  process.exit(1);
}

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
  logger.info(`API Lovelace Factory sur http://localhost:${port}`)
});
