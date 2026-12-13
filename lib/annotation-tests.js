const tests = {
  image: [
    { prompt: { en: 'Which annotation is best for a rectangular object?', fr: 'Quelle annotation convient à un objet rectangulaire ?' }, options: { en: ['Bounding box', 'Speaker label', 'Timestamp', 'NER span'], fr: ['Boîte englobante', 'Label de locuteur', 'Horodatage', 'Span NER'] }, answer: 0 },
    { prompt: { en: 'What should you do when the object is partly outside the frame?', fr: 'Que faire lorsqu’un objet sort partiellement du cadre ?' }, options: { en: ['Follow the project edge rule', 'Invent the hidden edge', 'Delete the image', 'Change the class'], fr: ['Suivre la règle de bord du projet', 'Inventer le bord caché', 'Supprimer l’image', 'Changer la classe'] }, answer: 0 },
    { prompt: { en: 'A polygon should usually follow which boundary?', fr: 'Un polygone doit généralement suivre quelle limite ?' }, options: { en: ['The visible object boundary', 'The image border', 'A random rectangle', 'The annotator cursor'], fr: ['La limite visible de l’objet', 'Le bord de l’image', 'Un rectangle aléatoire', 'Le curseur de l’annotateur'] }, answer: 0 },
    { prompt: { en: 'What is a good reason to flag an image for review?', fr: 'Quelle est une bonne raison de signaler une image pour revue ?' }, options: { en: ['The guideline does not resolve an ambiguous case', 'The image is interesting', 'The label is short', 'The file has a number'], fr: ['La consigne ne tranche pas un cas ambigu', 'L’image est intéressante', 'Le label est court', 'Le fichier a un numéro'] }, answer: 0 },
    { prompt: { en: 'What should remain stable across a batch?', fr: 'Que faut-il garder stable dans un lot ?' }, options: { en: ['The agreed taxonomy and geometry rules', 'The annotator name', 'The browser theme', 'The monitor size'], fr: ['Le référentiel et les règles de géométrie convenus', 'Le nom de l’annotateur', 'Le thème du navigateur', 'La taille de l’écran'] }, answer: 0 }
  ],
  text: [
    { prompt: { en: 'What does NER identify?', fr: 'Que permet d’identifier la NER ?' }, options: { en: ['Named entities', 'Audio peaks', 'Image corners', 'Speaker volume'], fr: ['Des entités nommées', 'Des pics audio', 'Des coins d’image', 'Le volume d’un locuteur'] }, answer: 0 },
    { prompt: { en: 'What should you do with an ambiguous text?', fr: 'Que faire d’un texte ambigu ?' }, options: { en: ['Apply the review rule', 'Guess silently', 'Remove the source', 'Add a new label without approval'], fr: ['Appliquer la règle de revue', 'Deviner sans le signaler', 'Supprimer la source', 'Ajouter un label sans validation'] }, answer: 0 },
    { prompt: { en: 'In sentiment labeling, what is primary?', fr: 'En annotation de sentiment, quel est le point principal ?' }, options: { en: ['The project definition', 'The annotator’s mood', 'The text length', 'The file name'], fr: ['La définition du projet', 'L’humeur de l’annotateur', 'La longueur du texte', 'Le nom du fichier'] }, answer: 0 },
    { prompt: { en: 'What should a translation preserve?', fr: 'Que doit préserver une traduction ?' }, options: { en: ['The agreed meaning and project conventions', 'Every typo in every context', 'A new intent', 'A hidden annotation'], fr: ['Le sens convenu et les conventions du projet', 'Toutes les fautes dans tous les contextes', 'Une nouvelle intention', 'Une annotation cachée'] }, answer: 0 },
    { prompt: { en: 'Why keep the source text in an export?', fr: 'Pourquoi conserver le texte source dans un export ?' }, options: { en: ['To audit the annotation decision', 'To make the file heavier', 'To hide the label', 'To replace the guideline'], fr: ['Pour auditer la décision d’annotation', 'Pour alourdir le fichier', 'Pour cacher le label', 'Pour remplacer la consigne'] }, answer: 0 }
  ],
  audio: [
    { prompt: { en: 'What should timestamps describe?', fr: 'Que doivent décrire les horodatages ?' }, options: { en: ['The start and end of the spoken segment', 'The upload time', 'The speaker’s age', 'The file size'], fr: ['Le début et la fin du segment parlé', 'L’heure d’envoi', 'L’âge du locuteur', 'La taille du fichier'] }, answer: 0 },
    { prompt: { en: 'When should a new speaker label be added?', fr: 'Quand ajouter un nouveau label de locuteur ?' }, options: { en: ['When the speaker changes', 'Every five seconds', 'At every comma', 'Only at the end'], fr: ['Quand le locuteur change', 'Toutes les cinq secondes', 'À chaque virgule', 'Seulement à la fin'] }, answer: 0 },
    { prompt: { en: 'What should an uncertain passage use?', fr: 'Que doit utiliser un passage incertain ?' }, options: { en: ['The agreed uncertainty marker', 'A guessed word without a note', 'A blank timestamp', 'A new language'], fr: ['Le marqueur d’incertitude convenu', 'Un mot deviné sans note', 'Un horodatage vide', 'Une nouvelle langue'] }, answer: 0 },
    { prompt: { en: 'What is important in a speaker-attributed transcript?', fr: 'Quel élément est important dans une transcription attribuée aux locuteurs ?' }, options: { en: ['Consistent speaker IDs', 'The annotator’s keyboard', 'A new file name per word', 'No timestamps'], fr: ['Des identifiants de locuteur cohérents', 'Le clavier de l’annotateur', 'Un nouveau nom de fichier par mot', 'Aucun horodatage'] }, answer: 0 },
    { prompt: { en: 'What should be checked before audio delivery?', fr: 'Que vérifier avant la livraison audio ?' }, options: { en: ['Gaps, overlaps, IDs and required fields', 'Only the waveform colour', 'The browser history', 'The applicant’s bank details'], fr: ['Les trous, chevauchements, identifiants et champs obligatoires', 'Seulement la couleur de la forme d’onde', 'L’historique du navigateur', 'Les coordonnées bancaires du candidat'] }, answer: 0 }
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
