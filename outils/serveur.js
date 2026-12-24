import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { argv } from 'node:process';
import { fileURLToPath } from 'node:url';

const RACINE = fileURLToPath(new URL('..', import.meta.url));

const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

/** Sert les fichiers du jeu, par morceaux quand le navigateur le demande (pour les films). */
async function repondre(requete, reponse) {
  const { pathname } = new URL(requete.url, 'http://localhost');
  const chemin = join(RACINE, normalize(pathname === '/' ? '/index.html' : pathname));
  const infos = await stat(chemin).catch(() => null);
  if (!infos?.isFile()) {
    reponse.writeHead(404).end();
    return;
  }

  const morceau = lireMorceau(requete.headers.range, infos.size);
  const { debut, fin } = morceau ?? { debut: 0, fin: infos.size - 1 };
  reponse.writeHead(morceau ? 206 : 200, {
    'Content-Type': TYPES[extname(chemin)] ?? 'application/octet-stream',
    'Content-Length': fin - debut + 1,
    'Accept-Ranges': 'bytes',
    ...(morceau && { 'Content-Range': `bytes ${debut}-${fin}/${infos.size}` }),
  });
  createReadStream(chemin, { start: debut, end: fin }).pipe(reponse);
}

/** Lit un en-tête comme « bytes=1000-1999 ». La fin est facultative. */
function lireMorceau(entete, taille) {
  const [, debut, fin] = /^bytes=(\d+)-(\d*)$/.exec(entete ?? '') ?? [];
  return debut && { debut: Number(debut), fin: fin ? Number(fin) : taille - 1 };
}

/** Démarre le serveur et donne son adresse. Le port 0 laisse le système en choisir un libre. */
export function demarrerServeur(port = 0) {
  const serveur = createServer(repondre);
  return new Promise((resoudre) => {
    serveur.listen(port, '127.0.0.1', () => {
      resoudre({ serveur, adresse: `http://127.0.0.1:${serveur.address().port}` });
    });
  });
}

if (argv[1] === fileURLToPath(import.meta.url)) {
  const { adresse } = await demarrerServeur(8080);
  console.log(`Le jeu tourne sur ${adresse}`);
}
