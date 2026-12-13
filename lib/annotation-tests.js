const tests = {
  image: [
    { prompt: { en: 'Which annotation is best for a rectangular object?', fr: 'Quelle annotation convient à un objet rectangulaire ?' }, options: { en: ['Bounding box', 'Speaker label', 'Timestamp', 'NER span'], fr: ['Boîte englobante', 'Label de locuteur', 'Horodatage', 'Span NER'] }, answer: 0 },
    { prompt: { en: 'What should you do when the object is partly outside the frame?', fr: 'Que faire lorsqu’un objet sort partiellement du cadre ?' }, options: { en: ['Invent the hidden edge', 'Follow the project edge rule', 'Delete the image', 'Change the class'], fr: ['Inventer le bord caché', 'Suivre la règle de bord du projet', 'Supprimer l’image', 'Changer la classe'] }, answer: 1 },
    { prompt: { en: 'A polygon should usually follow which boundary?', fr: 'Un polygone doit généralement suivre quelle limite ?' }, options: { en: ['The image border', 'A random rectangle', 'The visible object boundary', 'The annotator cursor'], fr: ['Le bord de l’image', 'Un rectangle aléatoire', 'La limite visible de l’objet', 'Le curseur de l’annotateur'] }, answer: 2 },
    { prompt: { en: 'What is a good reason to flag an image for review?', fr: 'Quelle est une bonne raison de signaler une image pour revue ?' }, options: { en: ['The image is interesting', 'The guideline does not resolve an ambiguous case', 'The label is short', 'The file has a number'], fr: ['L’image est intéressante', 'La consigne ne tranche pas un cas ambigu', 'Le label est court', 'Le fichier a un numéro'] }, answer: 1 },
    { prompt: { en: 'What should remain stable across a batch?', fr: 'Que faut-il garder stable dans un lot ?' }, options: { en: ['The annotator name', 'The agreed taxonomy and geometry rules', 'The browser theme', 'The monitor size'], fr: ['Le nom de l’annotateur', 'Le référentiel et les règles de géométrie convenus', 'Le thème du navigateur', 'La taille de l’écran'] }, answer: 1 }
  ],
  text: [
    { prompt: { en: 'What does NER identify?', fr: 'Que permet d’identifier la NER ?' }, options: { en: ['Named entities', 'Audio peaks', 'Image corners', 'Speaker volume'], fr: ['Des entités nommées', 'Des pics audio', 'Des coins d’image', 'Le volume d’un locuteur'] }, answer: 0 },
    { prompt: { en: 'What should you do with an ambiguous text?', fr: 'Que faire d’un texte ambigu ?' }, options: { en: ['Guess silently', 'Apply the review rule', 'Remove the source', 'Add a new label without approval'], fr: ['Deviner sans le signaler', 'Appliquer la règle de revue', 'Supprimer la source', 'Ajouter un label sans validation'] }, answer: 1 },
    { prompt: { en: 'In sentiment labeling, what is primary?', fr: 'En annotation de sentiment, quel est le point principal ?' }, options: { en: ['The annotator’s mood', 'The project definition', 'The text length', 'The file name'], fr: ['L’humeur de l’annotateur', 'La définition du projet', 'La longueur du texte', 'Le nom du fichier'] }, answer: 1 },
    { prompt: { en: 'What should a translation preserve?', fr: 'Que doit préserver une traduction ?' }, options: { en: ['A new intent', 'The agreed meaning and project conventions', 'Every typo in every context', 'A hidden annotation'], fr: ['Une nouvelle intention', 'Le sens convenu et les conventions du projet', 'Toutes les fautes dans tous les contextes', 'Une annotation cachée'] }, answer: 1 },
    { prompt: { en: 'Why keep the source text in an export?', fr: 'Pourquoi conserver le texte source dans un export ?' }, options: { en: ['To make the file heavier', 'To audit the annotation decision', 'To hide the label', 'To replace the guideline'], fr: ['Pour alourdir le fichier', 'Pour auditer la décision d’annotation', 'Pour cacher le label', 'Pour remplacer la consigne'] }, answer: 1 }
  ],
  audio: [
    { prompt: { en: 'What should timestamps describe?', fr: 'Que doivent décrire les horodatages ?' }, options: { en: ['The start and end of the spoken segment', 'The upload time', 'The speaker’s age', 'The file size'], fr: ['Le début et la fin du segment parlé', 'L’heure d’envoi', 'L’âge du locuteur', 'La taille du fichier'] }, answer: 0 },
    { prompt: { en: 'When should a new speaker label be added?', fr: 'Quand ajouter un nouveau label de locuteur ?' }, options: { en: ['Every five seconds', 'When the speaker changes', 'At every comma', 'Only at the end'], fr: ['Toutes les cinq secondes', 'Quand le locuteur change', 'À chaque virgule', 'Seulement à la fin'] }, answer: 1 },
    { prompt: { en: 'What should an uncertain passage use?', fr: 'Que doit utiliser un passage incertain ?' }, options: { en: ['A guessed word without a note', 'The agreed uncertainty marker', 'A blank timestamp', 'A new language'], fr: ['Un mot deviné sans note', 'Le marqueur d’incertitude convenu', 'Un horodatage vide', 'Une nouvelle langue'] }, answer: 1 },
    { prompt: { en: 'What is important in a speaker-attributed transcript?', fr: 'Quel élément est important dans une transcription attribuée aux locuteurs ?' }, options: { en: ['The annotator’s keyboard', 'Consistent speaker IDs', 'A new file name per word', 'No timestamps'], fr: ['Le clavier de l’annotateur', 'Des identifiants de locuteur cohérents', 'Un nouveau nom de fichier par mot', 'Aucun horodatage'] }, answer: 1 },
    { prompt: { en: 'What should be checked before audio delivery?', fr: 'Que vérifier avant la livraison audio ?' }, options: { en: ['Only the waveform colour', 'Gaps, overlaps, IDs and required fields', 'The browser history', 'The applicant’s bank details'], fr: ['Seulement la couleur de la forme d’onde', 'Les trous, chevauchements, identifiants et champs obligatoires', 'L’historique du navigateur', 'Les coordonnées bancaires du candidat'] }, answer: 1 }
  ]
};

function publicTest(specialty, locale) {
  return (tests[specialty] || []).map((question, index) => ({
    id: 'q' + index,
    prompt: question.prompt[locale] || question.prompt.en,
    options: question.options[locale] || question.options.en
  }));
}

function gradeTest(specialty, answers) {
  const questions = tests[specialty] || [];
  const correct = questions.reduce((total, question, index) => total + (String(answers?.['q' + index]) === String(question.answer) ? 1 : 0), 0);
  return { correct, total: questions.length, percent: questions.length ? Math.round(correct / questions.length * 100) : 0 };
}

module.exports = { publicTest, gradeTest, specialties: Object.keys(tests) };
