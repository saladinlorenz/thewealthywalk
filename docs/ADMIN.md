# Administration et configuration

## Compte administrateur

1. Depuis le dossier siteweb, lancer node scripts/hash-admin-password.js.
2. Saisir le mot de passe dans le terminal. Le script affiche une valeur ADMIN_PASSWORD_HASH=scrypt$... et ne l’écrit dans aucun fichier.
3. Définir ces variables d’environnement sur l’hébergement, sans les committer :

    MONGODB_URI=mongodb+srv://...
    ADMIN_USERNAME=...
    ADMIN_PASSWORD_HASH=scrypt$...
    PRIVATE_UPLOAD_DIR=/chemin/privé/hors/public
    ADMIN_ALERT_EMAIL=...
    SMTP_HOST=...
    SMTP_PORT=465
    SMTP_USER=...
    SMTP_PASS=...
    CANDIDATE_SESSION_SECRET=une-valeur-aleatoire-longue

ADMIN_ALERT_EMAIL reçoit une alerte pour chaque nouvelle candidature si SMTP est configuré. Par défaut, l’alerte va à l’adresse de contact du site. Une erreur d’alerte ne supprime pas la candidature déjà enregistrée ; elle est journalisée côté serveur.

Les candidats créent leur mot de passe dans le formulaire, reçoivent un lien de vérification valable 24 heures, puis peuvent utiliser /candidate-login. Le lien « mot de passe oublié » expire après 1 heure. CANDIDATE_SESSION_SECRET doit être une valeur aléatoire longue et différente des autres secrets en production.

## Connexion

Ouvrir /admin (ou /fr/admin) en HTTPS et utiliser ADMIN_USERNAME et le mot de passe correspondant à ADMIN_PASSWORD_HASH. En production, l’admin refuse les requêtes HTTP non chiffrées. L’authentification HTTP Basic protège aussi les CV, l’export et les actions de statut/note/suppression ; les tentatives échouées sont limitées, les actions POST utilisent un token CSRF et les réponses admin sont marquées no-store. /admin est exclu du robots.txt et reçoit noindex.

MongoDB doit être connecté pour enregistrer une candidature et afficher la liste. Sans MONGODB_URI, les pages publiques restent disponibles et le formulaire indique que le service est momentanément indisponible.

Les CV sont stockés dans PRIVATE_UPLOAD_DIR, jamais sous public/ ; l’application refuse de démarrer si le chemin configuré se trouve dans public/. Le type réel est vérifié par signature PDF ou par la structure ZIP minimale d’un DOCX avant écriture. Le téléchargement passe par une route authentifiée et le nom stocké est généré aléatoirement.

## Test local sans identifiants externes

Pour vérifier le parcours complet avant de renseigner MongoDB et SMTP, lancer le serveur avec DEV_MEMORY_DB=1, ADMIN_USERNAME et un ADMIN_PASSWORD_HASH. Ce mode conserve les candidatures uniquement en mémoire du processus et ne doit pas être utilisé en production. Le script node scripts/integration-memory.js vérifie candidature, admin, score, résultat de test et doublon e-mail ; il utilise TEST_ADMIN_USERNAME et TEST_ADMIN_PASSWORD.
