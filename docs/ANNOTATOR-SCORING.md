# Barème des candidatures

Le score interne est sur 100 :

| Composant | Maximum | Règle |
| --- | ---: | --- |
| Test | 40 | Pourcentage du test multiplié par 0,4 ; aucun test = 0 point affiché et score partiel. |
| Langues | 20 | Moyenne des niveaux lu/écrit/oral de toutes les langues, A1=1 à C2/natif=6, ramenée sur 20. |
| Expérience | 20 | Débutant=0, moins de 2 ans=8, 2 à 5 ans=14, plus de 5 ans=20. |
| Disponibilité | 10 | 20 h ou plus=10, 10–19 h=7, 5–9 h=4, moins de 5 h=2. |
| Matériel | 10 | Ordinateur=6, casque=4. |

Tant qu’aucun test n’est enregistré dans la collection test_results, l’admin affiche score / 60 et « score partiel sur 60 ». Le score est calculé côté serveur dans lib/scoring.js ; lorsqu’un mini-test est envoyé avec l’identifiant du candidat, une ligne est créée dans test_results et le score est recalculé sur 100.
