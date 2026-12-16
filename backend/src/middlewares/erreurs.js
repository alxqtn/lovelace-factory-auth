import { ErreurHttp } from '../erreurs.js';
import { logger } from '../utils/logger.js';

// Un seul endroit transforme toutes les erreurs en réponses HTTP.
// Express le reconnaît à ses 4 paramètres.
export function gestionErreurs(err, req, res, next) {
  if (err instanceof ErreurHttp) {
    return res.status(err.status).json({ message: err.message, erreurs: err.details });
  }
  // JSON mal formé envoyé par le client
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Le corps de la requête doit être du JSON valide' });
  }

  logger.error('Request failed', {
    url:    req.url,
    method: req.method,
    status: err.status,
    message: err.message,
    details: err.details,
    // Jamais : req.body (peut contenir des mots de passe)
    // Jamais : err.stack en production
    stack: process.env.NODE_ENV === 'development' && err.stack
  });

  res.status(500).json({ message: 'Erreur interne du serveur' });
}
