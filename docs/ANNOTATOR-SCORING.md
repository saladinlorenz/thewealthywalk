# Barème des candidatures

Le score interne est sur 100 :

| Composant | Maximum | Règle |
| --- | ---: | --- |
| Test | 40 | Pourcentage du test multiplié par 0,4 ; aucun test = 0 point affiché et score partiel. |
| Langues | 20 | Meilleure moyenne des niveaux lu/écrit/oral parmi les langues déclarées, A1=1 à C2/natif=6, ramenée sur 20. |
| Expérience | 20 | Débutant=0, moins de 2 ans=8, 2 à 5 ans=14, plus de 5 ans=20. |
| Disponibilité | 10 | 20 h ou plus=10, 10–19 h=7, 5–9 h=4, moins de 5 h=2. |
| Matériel | 10 | Ordinateur=6, casque=4. |

Tant qu’aucun test n’est enregistré dans la collection test_results, l’admin affiche score / 60 et « score partiel sur 60 ». Le score est calculé côté serveur dans lib/scoring.js ; les démonstrations publiques ne modifient aucun dossier. Les exercices de l’espace candidat conservent le dernier résultat sur trois par spécialité dans practice. Ils ne modifient ni le score ni le statut. Les anciens résultats sont conservés.

## Données de qualification avant test

Le formulaire collecte également des éléments de revue humaine qui ne sont pas convertis automatiquement en points : modalité principale, volume approximatif, outils et plateformes, niveau d’études, diplôme, domaine d’études, établissement, année d’obtention, certifications, statut professionnel, activité actuelle, expertise métier et secteurs maîtrisés, secteurs et responsabilités, expérience de contrôle qualité et exemple de projet ou d’expertise métier. Ces champs permettent d’identifier une personne compétente en médecine, mécanique, ingénierie ou autre domaine même si elle n’a pas encore travaillé comme annotateur.

Ces déclarations restent auto-rapportées. L’administrateur doit les vérifier avec le CV, le portfolio, un échange ou un test adapté au projet ; un diplôme ou un métier ne constitue pas une garantie de qualité d’annotation.

Le formulaire demande aussi la langue maternelle pour chaque langue déclarée, le statut particulier/freelance, la capacité déclarée à suivre des consignes détaillées, une préférence de paiement sans coordonnées financières et un accord explicite pour les contenus sensibles ou réglementés. Ces informations servent à l’affectation et à la revue humaine ; elles n’ajoutent pas automatiquement de points au score.
