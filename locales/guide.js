// Each workshop has a worked example, a reasoning sequence and fresh practice cases.
module.exports=fr=>{
  const t=(a,b)=>fr?a:b;
  function chapter(sample,steps,labels,rows){
    return {sample,steps,drills:rows.map(([prompt,key,why,options])=>({prompt,key,why,options:options||labels}))};
  }
  const intent=t(['Suivi','Annulation','À revoir'],['Tracking','Cancel','Review']);
  return {
    basics:chapter(t('« Ne l’annulez surtout pas. Où est mon colis ? »','“Please don’t cancel it. Where is my parcel?”'),t([
      'Découpez le message en deux demandes. « Ne l’annulez surtout pas » indique ce que le client veut éviter. Le mot « annulez » isolé vous induirait en erreur.',
      'Repérez l’action attendue. La question « Où est mon colis ? » appelle une information sur la livraison. Une seule étiquette suffit.',
      'Choisissez « Suivi ». Relisez le message avec cette réponse en tête. Donner la position du colis respecte aussi la première phrase.'
    ],[
      'Split the message into two parts. “Don’t cancel it” tells you what the customer wants to avoid. The word “cancel” alone is misleading.',
      'Find the action the customer expects. “Where is my parcel?” requests a delivery update. One label covers that request.',
      'Choose Tracking. Read the message again. Reporting the parcel location also respects the first sentence.'
    ]),intent,[
      [t('« Depuis mardi, aucune nouvelle. Le colis est-il encore au dépôt ? »','“No news since Tuesday. Is the parcel still at the depot?”'),0,t('La date donne du contexte. La question porte sur la position du colis.','The date is background information. The question asks for the parcel location.')],
      [t('« Gardez la commande. Finalement, annulez-la… ou gardez-la. »','“Keep my order. Actually, cancel it… or keep it.”'),2,t('Les instructions se contredisent. Transmettez le cas à un réviseur sans choisir à la place du client.','The instructions conflict. Refer it to a reviewer instead of deciding for the customer.')],
      [t('« Peu importe où il se trouve. Je souhaite annuler mon achat. »','“Its location no longer matters. I want to cancel my purchase.”'),1,t('La localisation est écartée explicitement. La demande restante est une annulation.','Location is explicitly dismissed. The remaining request is cancellation.')],
      [t('« Merci pour votre aide hier ! »','“Thanks for your help yesterday!”'),2,t('Un remerciement ne correspond à aucune des deux intentions. Signalez ce cas hors catégorie.','A thank-you matches neither action. Flag it as outside the available classes.')],
      [t('« Si je voulais annuler, je vous le dirais. Quand arrive la livraison ? »','“If I wanted to cancel, I would tell you. When is delivery due?”'),0,t('Une hypothèse ne constitue pas une instruction. La date de livraison relève du suivi.','A hypothetical is not an instruction. Delivery dates belong to Tracking.')],
      [t('« Merci de stopper la commande 041. »','“Please stop order 041.”'),1,t('« Stopper » et « annuler » ont le même sens dans cette phrase. Le numéro identifie la commande.','Stop and cancel mean the same thing here. The number identifies the order.')]
    ]),
    image:chapter(t('Lot nature · Une seule catégorie par image','Wildlife batch · One class per image'),t([
      'Faites un premier passage pour repérer le sujet. La branche traverse presque toute la scène, mais c’est l’animal posé dessus que le client veut classer.',
      'Cherchez deux indices indépendants. Ici, un bec pointu et des ailes couvertes de plumes confirment la catégorie Oiseau. La couleur seule serait un indice fragile.',
      'Vérifiez la précision demandée. Évitez d’ajouter une espèce ou un âge quand la liste demande uniquement une catégorie.'
    ],[
      'Scan for the subject. The branch spans most of the scene, but the animal sitting on it is the classification target.',
      'Find two independent clues. A pointed beak and feathered wings support Bird. Color alone would be weak evidence.',
      'Check the requested precision. Avoid adding species or age when the list only asks for a category.'
    ]),t(['Oiseau','Mammifère','Aucun animal'],['Bird','Mammal','No animal']),[
      [t('Un nid vide sur une branche. Quel animal est visible ?','An empty nest on a branch. What animal is visible?'),2,t('Un nid suggère une présence passée. Aucun animal n’apparaît dans la scène.','A nest suggests past activity. No animal appears in the scene.')],
      [t('Une chauve-souris vole devant un mur.','A bat flies past a wall.'),1,t('Les chauves-souris sont des mammifères. La capacité à voler ne suffit pas pour classer un oiseau.','Bats are mammals. Flight alone does not identify a bird.')]
    ]),
    boxes:chapter(t('Audit visuel · Comparez les trois cadres','Visual audit · Compare three boxes'),t([
      'Le premier cadre coupe la queue et le bec. Cherchez les quatre extrémités visibles avant de tracer. Une petite partie oubliée reste une erreur, même si la couleur principale est bien couverte.',
      'Le deuxième cadre inclut tout l’oiseau mais aussi trop de décor. Faites glisser chaque bord vers l’intérieur jusqu’au premier pixel du sujet.',
      'Le troisième cadre touche la queue, la tête, le bec et les pattes. La branche entre les pattes reste dans le rectangle. C’est normal pour cette forme.'
    ],[
      'The first box clips the tail and bill. Locate all four visible extremes before drawing. Missing a small part still matters even if the main body is covered.',
      'The second includes the whole bird with too much background. Move each edge inward to the first pixel of the subject.',
      'The third touches the tail, head, bill and feet. Some branch between the feet remains inside. That is normal for a rectangle.'
    ]),t(['Resserrer','Agrandir','Conserver'],['Tighten','Expand','Keep']),[
      [t('La pointe de la queue dépasse à gauche.','The tail tip extends outside the left edge.'),1,t('Déplacez uniquement le bord gauche jusqu’à la pointe.','Move only the left edge to the tip.')],
      [t('Un espace vide de la largeur du bec subsiste au-dessus de la tête.','A gap the width of the bill remains above the head.'),0,t('Descendez le bord supérieur. Les trois autres bords peuvent rester en place.','Lower the top edge. Leave the other three edges in place.')]
    ]),
    text:chapter(t('« Fatou rejoint Saint-Louis via Thiès le 4 mai. »','“Sam travels to New York via Boston on May 4.”'),t([
      'Le client demande la destination. Soulignez mentalement les lieux possibles, Saint-Louis et Thiès. Fatou est la personne qui voyage.',
      '« Via » introduit l’étape intermédiaire. Le verbe « rejoint » pointe vers la destination. Sélectionnez Saint-Louis en entier.',
      'Relisez les deux caractères voisins. L’espace avant le nom et celui qui le suit restent dehors. Le trait d’union appartient au lieu.'
    ],[
      'The client wants the destination. Identify possible places, New York and Boston. Sam is the traveler.',
      '“Via” introduces an intermediate stop. “To” points to the destination. Select all of New York.',
      'Check both boundaries. Exclude the spaces around the name. Preserve the space between New and York.'
    ]),null,[
      [t('« Départ de Porto-Novo. » Sélectionnez la ville.','“Leaving Salt Lake City.” Select the city.'),1,t('Gardez le nom complet sans le point final.','Keep the full name without the period.'),t(['Porto','Porto-Novo','Porto-Novo.'],['Salt Lake','Salt Lake City','Salt Lake City.'])],
      [t('« Réservation (XM-07). » Extrayez le code.','“Booking (XM-07).” Extract the code.'),2,t('Les parenthèses délimitent le code et le zéro en fait partie.','Parentheses delimit the code. The leading zero belongs to it.'),['(XM-07)','XM-7','XM-07']]
    ]),
    audio:chapter(t('Écoute guidée · Un trajet en train','Guided listening · A train journey'),t([
      'Écoutez une première fois sans taper. Repérez le sujet, l’action et le moment. Ne complétez pas la phrase à partir de ce qui vous semblerait logique.',
      'Réécoutez en vous concentrant sur le verbe. « Arrive » et « part » décrivent le même trajet dans des sens différents. Un seul mot peut inverser le message.',
      'Écoutez une dernière fois en suivant votre texte. Conservez les mots prononcés et utilisez le marqueur prévu pour un passage impossible à comprendre.'
    ],[
      'Listen once without typing. Find the subject, action and time. Avoid completing the sentence based on expectations.',
      'Listen again for the verb. “Arrives” and “leaves” describe different ends of the same trip. One word can reverse the meaning.',
      'Play the clip once more while following your text. Keep spoken words and use the project marker for anything impossible to understand.'
    ]),null,[
      [t('Vous entendez « deux billets ». Quelle transcription respecte la consigne ?','You hear “two tickets”. Which transcript follows the rule?'),1,t('Écrivez les nombres en toutes lettres dans ce projet.','This project spells numbers out.'),t(['2 billets','deux billets','deux tickets'],['2 tickets','two tickets','two passes'])],
      [t('Un bruit masque le nom de la gare après deux écoutes.','Noise masks the station name after two listens.'),0,t('Le marqueur conserve la position du passage sans inventer un lieu.','The marker preserves the gap without inventing a place.'),['[inaudible]',t('Deviner','Guess'),t('Supprimer la phrase','Delete the sentence')]]
    ]),
    evaluation:chapter(t('Source · Fermeture à 18 h. Question · À quelle heure faut-il partir ? Réponse · « Avant 18 h, car les bus cessent de circuler à 18 h. »','Source · Closes at 6 pm. Question · When should we leave? Answer · “Before 6 pm because buses stop at 6 pm.”'),t([
      'Séparez les affirmations. La réponse donne une heure et ajoute une explication sur les bus. Vérifiez chaque élément séparément.',
      'La source indique la fermeture. Elle ne dit rien sur les transports. L’explication paraît plausible mais reste invérifiable.',
      'Préférez une réponse qui relie le départ à la fermeture. Dans votre justification, citez précisément le détail ajouté.'
    ],[
      'Separate claims. The answer gives a time and adds a reason about buses. Check each independently.',
      'The source gives the closing time. It says nothing about transport. The explanation sounds plausible but lacks support.',
      'Prefer a response tying departure to closing time. Identify the exact unsupported detail in your rationale.'
    ]),null,[
      [t('Source · Entrée libre samedi. Combien coûte la visite samedi ?','Source · Free entry Saturday. What does Saturday admission cost?'),1,t('La gratuité est confirmée seulement pour samedi.','Free admission is confirmed only for Saturday.'),t(['Toujours gratuite','Gratuite samedi','5 €'],['Always free','Free on Saturday','€5'])],
      [t('Source · Visites à 10 h et 14 h. Répondez uniquement avec la première heure.','Source · Tours at 10 am and 2 pm. Give only the first time.'),2,t('La réponse doit aussi respecter le format demandé.','The answer must also follow the requested format.'),t(['10 h et 14 h','Le matin','10 h'],['10 am and 2 pm','Morning','10 am'])]
    ]),
    privacy:chapter(t('Incident · Un nom apparaît dans une image censée être anonymisée.','Incident · A name appears in an image expected to be anonymous.'),t([
      'Suspendez la tâche concernée. Recopier le nom dans une capture ou un message créerait une deuxième copie des données.',
      'Relevez seulement la référence interne et le type de problème. Exemple de signalement acceptable pour ce projet, « Tâche 42, nom visible en haut à droite ». ',
      'Envoyez ce signalement dans le canal autorisé. Attendez les instructions de la personne responsable avant de reprendre cette tâche.'
    ],[
      'Pause the affected task. Copying the name into a screenshot or message creates another copy of the data.',
      'Record only the internal reference and issue type. A suitable report is “Task 42, name visible at top right.”',
      'Send the report through the approved channel. Wait for the project lead’s instructions before resuming this task.'
    ]),null,[
      [t('Une collègue demande le fichier sur sa messagerie personnelle.','A colleague requests the file in a personal chat.'),1,t('Même un membre de l’équipe doit utiliser un accès autorisé.','Even teammates must use approved access.'),t(['Envoyer une copie','La diriger vers la plateforme','Envoyer une photo'],['Send a copy','Direct her to the platform','Send a photo'])],
      [t('Un mot technique est inconnu.','You encounter an unfamiliar term.'),0,t('Le glossaire interne permet de chercher sans exporter les données.','The internal glossary lets you search without exporting data.'),t(['Consulter le glossaire interne','Coller la phrase dans un outil public'],['Use the internal glossary','Paste the sentence into a public tool'])]
    ]),
    review:chapter(t('Lot à auditer · 11 CHAT | 12 CHIEN | 12 CHIEN | 14 —','Batch to audit · 11 CAT | 12 DOG | 12 DOG | 14 —'),t([
      'Comptez les lignes puis les références distinctes. Quatre lignes contiennent seulement trois identifiants. La référence 12 apparaît deux fois.',
      'Contrôlez ensuite les valeurs. Même si les deux lignes 12 sont identiques, vérifiez la source avant toute suppression. La ligne 14 reste vide.',
      'Consignez les deux anomalies séparément. Une référence manquante dans la suite numérique ne prouve pas que la ligne 13 était attendue.'
    ],[
      'Count rows, then distinct IDs. Four rows contain only three IDs. Reference 12 appears twice.',
      'Check values next. Even when the two rows match, consult the source before deleting anything. Row 14 is blank.',
      'Report the two issues separately. A gap in the sequence does not prove that row 13 was expected.'
    ]),null,[
      [t('21 CHAT | 22 chat · La casse doit être exacte.','21 CAT | 22 cat · Case must match.'),1,t('Le format exige des majuscules. Le sens seul ne suffit pas.','The schema requires uppercase. Meaning alone is insufficient.'),t(['Valider','Signaler 22','Signaler 21'],['Approve','Flag 22','Flag 21'])],
      [t('31 CHIEN | 31 CHAT · Quelle action vient en premier ?','31 DOG | 31 CAT · What comes first?'),2,t('Une comparaison avec la source permet de trancher sans perte de données.','Check the source before making a change that could lose data.'),t(['Garder la première','Retirer les deux','Vérifier la source'],['Keep the first','Remove both','Check the source'])]
    ])
  };
};
