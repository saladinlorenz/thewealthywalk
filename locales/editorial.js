// Bilingual copy shared by the main client and recruitment journeys.
module.exports = function editorial(t, fr) {
  const pick = (a,b) => fr ? a : b;
  Object.assign(t.nav, {
    dataLabeling: pick('Annotation','Data labeling'), workWithUs:pick('Devenir annotateur','Become an annotator'),
    contact:pick('Lancer un pilote','Request a pilot'), security:pick('Qualité et sécurité','Quality & security')
  });
  t.home.slogan=pick('Une équipe pour annoter vos images, vos textes et vos enregistrements audio.','Human annotation for images, text and audio.');
  t.home.ctaPrimary=t.nav.contact;
  t.home.ctaSecondary=pick('Voir les exemples','View samples');
  Object.assign(t.experience,{
    eyebrow: pick('ANNOTATION DE DONNÉES POUR L’IA','DATA LABELING FOR AI'),
    title:pick('Vos données,','Your data,'),
    emphasis:pick('annotées à la main.','labeled by people.'),
    intro:pick('Notre équipe identifie les objets dans vos images, classe vos textes et transcrit vos enregistrements. Commencez par un échantillon pour valider les consignes et le format de livraison.','Our team identifies objects in images, classifies text and transcribes audio. Start with a small batch to check the labels and export format before scaling up.'),
    demo:pick('Données fictives','Sample data'),workshop:pick('Essayez les trois formats','Explore three sample tasks'),
    methodTitle:pick('Du premier exemple au lot validé','From one example to an approved batch'),
    methodText:pick('Un échantillon permet de repérer les cas ambigus. Nous décidons avec vous comment les traiter avant de poursuivre.','A sample brings ambiguous cases to light. We agree on how to handle them before processing the rest.'),
    deliver:pick('Que contient la livraison ?','What will you receive?'),
    deliverText:pick('Ici, un client demande où en est sa commande en darija. L’annotation identifie son intention et extrait le numéro de commande. Consultez les exemples CSV et JSONL pour voir la structure des fichiers.','Here, a customer asks about an order in Algerian Darija. The annotation captures their intent and extracts the order number. Inspect the CSV and JSONL samples to see the file structure.'),
    recruitTitle:pick('Vous souhaitez devenir annotateur ?','Interested in annotation work?'),
    recruitText:pick('Découvrez les tâches, les conditions et les étapes de la candidature. Les débutants peuvent postuler gratuitement.','See the work, the requirements and how to apply. Beginners are welcome and applying is free.'),
    talentEyebrow:pick('CANDIDATURES · 18 ANS ET PLUS','APPLICATIONS · AGES 18+'),
    talentTitle:pick('Devenez','Become a'),
    talentEmphasis:pick('annotateur de données.','data annotator.'),
    talentIntro:pick('Repérez un objet, classez un message ou vérifiez une transcription. Indiquez-nous vos langues et vos disponibilités pour que nous puissions vous contacter par e-mail lorsqu’un projet correspond.','Identify an object, classify a message or review a transcript. Tell us your languages and availability so we can email you when a project matches.'),
    pathTitle:pick('Que se passe-t-il après l’inscription ?','What happens after you apply?'),
    pathIntro:pick('Vous pourrez suivre votre candidature et essayer les exercices dans votre espace personnel.','Track your application and try practice tasks in your account.'),
    talentClose:pick('Prêt à créer votre profil ?','Ready to create your profile?'),
    close:pick('Testons vos consignes sur un échantillon.','Let’s test your guidelines on a sample.'),
    closeText:pick('Précisez le type de données, le volume et les langues. Nous vous répondrons par e-mail pour définir le pilote.','Share the data type, volume and languages. We’ll email you to agree on the pilot.'),
    faqClient:pick('Avant de lancer un pilote','Before you start a pilot'),
    questions:pick([
      ['Que dois-je envoyer pour obtenir un devis ?','Décrivez la tâche, le volume, les langues, le délai et le résultat attendu. Gardez vos fichiers confidentiels jusqu’à ce que nous ayons convenu d’un transfert sécurisé.'],
      ['Comment vérifier la qualité du travail ?','Nous définissons ensemble des exemples de référence et les erreurs à surveiller. Vous examinez le lot pilote et validez les corrections avant de passer à un volume plus important.'],
      ['Quels formats puis-je demander ?','Par exemple, COCO pour des objets dans une image, CSV ou JSONL pour des textes, SRT pour des sous-titres. Nous vérifions la compatibilité avec vos outils pendant le pilote.'],
      ['Comment déterminez-vous le prix ?','Le volume, le niveau de détail, les langues et les contrôles nécessaires influencent le coût. Le périmètre et le tarif sont convenus avant la production.']
    ],[
      ['What do you need for a quote?','Describe the task, volume, languages, deadline and expected output. Keep confidential files private until we agree on a secure transfer method.'],
      ['How can I check the quality?','We agree on reference examples and errors to watch for. You review the pilot batch and approve corrections before we take on a larger volume.'],
      ['Which formats can I request?','Examples include COCO for objects in images, CSV or JSONL for text, and SRT for subtitles. We check compatibility with your tools during the pilot.'],
      ['How do you price a project?','Volume, detail, languages and review requirements affect cost. We agree on scope and pricing before production.']
    ])
  });
  Object.assign(t.about,{
    eyebrow:pick('L’agence','The agency'),title:pick('L’équipe derrière les annotations','The people behind the labels'),
    sub:pick('The Wealthy Walk réunit des annotateurs selon les langues, les compétences et les exigences de chaque projet.','The Wealthy Walk brings annotators together around the languages, skills and requirements of each project.'),
    copyTitle:pick('Comment nous travaillons','How we work'),
    paragraphs:pick(['Benabderrahmane Lahouari a fondé The Wealthy Walk. Notre premier échange porte sur une question concrète. Que doit reconnaître votre modèle et quelles erreurs doit-il éviter ?','Nous traduisons vos exemples en consignes pour les annotateurs. Sur un premier lot, nous examinons les désaccords avec vous et précisons les règles avant de poursuivre.'],['Benabderrahmane Lahouari founded The Wealthy Walk. We start with a practical question. What should your model recognize, and which errors matter most?','We turn your examples into instructions for annotators. On a small batch, we review disagreements with you and refine the rules before continuing.']),
    cta:{title:pick('Présentez-nous votre projet','Tell us about your project'),sub:t.experience.closeText,btn:t.nav.contact}
  });
  t.samples.intro=pick('Explorez nos démonstrations sur des données fictives et téléchargez les exemples de texte en CSV ou JSONL.','Explore fictional examples and download the sample text annotations in CSV or JSONL.');
  t.forAnnotators.apply=pick('Créer mon profil','Create my profile');
  t.forAnnotators.steps=pick([
    ['Créez votre profil','Indiquez vos langues, les tâches qui vous intéressent et vos disponibilités. Le CV est facultatif.'],
    ['Confirmez votre adresse e-mail','Ouvrez le lien reçu par e-mail. Il reste valable 24 heures. Vous pourrez ensuite vous connecter.'],
    ['Essayez les exercices','Entraînez-vous sur des images, des textes et des sons. Les résultats sont facultatifs et ne modifient pas votre classement.'],
    ['Recevez une invitation','Si une mission correspond, nous vous écrivons pour expliquer la tâche, le tarif et les conditions. Un test spécifique peut être demandé.']
  ],[
    ['Create a profile','Share your languages, preferred tasks and availability. A CV is optional.'],
    ['Verify your email','Open the link we send you within 24 hours. You can then sign in.'],
    ['Try practice tasks','Practice on images, text and sound. The exercises are optional and do not affect your ranking.'],
    ['Look out for an invitation','When a project matches, we email the task, rate and terms. A project-specific test may be required.']
  ]).map(([title,text])=>({title,text}));
  t.privacy.sections[4].p=pick('Le score initial tient compte de votre langue la mieux maîtrisée, de votre expérience, de vos disponibilités et de votre équipement. Les démonstrations publiques ne sont pas enregistrées dans votre dossier. Votre dernier résultat par exercice dans l’espace candidat est visible par l’équipe et ne modifie pas ce score. Une personne examine votre profil avant toute décision. Vous pouvez demander une explication ou une nouvelle revue.','The initial score considers your strongest language, experience, availability and equipment. Public demos are not recorded in your profile. Our team can see your latest practice result for each specialty in your account. These results do not change your score. A person reviews your profile before a decision. You can request an explanation or another review.');
  t.meta.about.description=t.about.sub;
  t.samples.title=pick('Exemples de données annotées','Sample annotations');
  t.samples.meta={title:t.samples.title,description:t.samples.intro};
  t.samples.modalitiesIntro=pick('Choisissez une tâche pour découvrir les consignes, les vérifications et les formats de livraison.','Choose a task to see the instructions, review process and export formats.');
  t.dataAnnotation.title=pick('Annotation d’images, de textes et d’enregistrements audio','Image, text and audio annotation');
  t.dataAnnotation.intro=pick('Nous préparons avec vous les consignes, faisons annoter un premier lot par notre équipe et vérifions les résultats avant la livraison.','We agree on guidelines with you, have our team label a pilot batch and review the results before delivery.');
  const tasks=pick([
    ['Annotation d’images','Indiquez les objets à identifier. Nous les classons ou délimitons leurs contours avec des rectangles, des polygones ou des masques.'],
    ['Annotation de textes','Nous classons les messages par sujet ou par intention, repérons les entités et signalons les formulations ambiguës.'],
    ['Transcription et annotation audio','Nous transcrivons les paroles, distinguons les voix et indiquons les passages difficiles à comprendre avec un repère temporel.']
  ],[
    ['Image annotation','Tell us which objects matter. We classify them or mark their boundaries with boxes, polygons or masks.'],
    ['Text annotation','We classify messages by topic or intent, identify entities and flag ambiguous wording for review.'],
    ['Audio transcription and labeling','We transcribe speech, distinguish speakers and mark unclear passages with timestamps.']
  ]);
  ['image','text','audio'].forEach((id,i)=>{
    const [title,promise]=tasks[i];
    Object.assign(t.dataAnnotation.modalityPages[id],{title,promise,cta:t.nav.contact});
    Object.assign(t.dataAnnotation.tasks[i],{title,text:promise});
  });
  t.contact.info=pick([
    {h:'Avant de partager vos données',p:'Décrivez vos contraintes de confidentialité. Nous conviendrons ensemble des accès et du mode de transfert.'},
    {h:'Pour évaluer le pilote',p:'Indiquez les erreurs qui auraient le plus d’impact sur votre projet. Elles nous aideront à définir les contrôles prioritaires.'}
  ],[
    {h:'Before sharing files',p:'Describe any confidentiality requirements. We’ll agree on access and a transfer method together.'},
    {h:'Evaluating your pilot',p:'Tell us which mistakes would matter most to your project. That helps us prioritize quality checks.'}
  ]);
  t.forAnnotators.requirements=[pick('Vous pouvez postuler depuis un téléphone. Pour travailler, prévoyez une connexion fiable et un ordinateur adapté à la tâche. Un casque peut être demandé pour les missions audio.','You can apply from your phone. Projects generally require reliable internet and a suitable computer. Audio tasks may also require headphones.')];
  t.forAnnotators.testsIntro=pick('Inscrivez-vous et confirmez votre adresse e-mail pour accéder aux tests de cinq questions par spécialité. Ces résultats restent séparés de votre candidature.','Sign up and verify your email to access five questions per specialty. These results stay separate from your application.');
  t.annotatorTests.description=t.forAnnotators.testsIntro;
  t.candidateAuth.loginIntro=pick('Connectez-vous pour suivre votre candidature et accéder aux exercices. Confirmez d’abord votre adresse avec le lien reçu par e-mail.','Sign in to track your application and practice. First, verify your address using the link in your email.');
  t.privacy.sections[2].p+=pick(' Le formulaire conserve un brouillon temporaire dans l’onglet en cours, sans le CV, les mots de passe ni les consentements. Il peut être restauré pendant une heure après la dernière saisie. Une candidature envoyée depuis le lien de campagne peut porter la mention TikTok.','The form keeps a temporary draft in the current tab, excluding your CV, passwords and consent choices. It can be restored for an hour after your last edit. Applications from our campaign link may be marked as coming from TikTok.');
  t.privacy.sections[4].p+=pick(' Dans l’académie, le compte conserve le meilleur résultat, le nombre de tentatives et les dates de progression par leçon. L’équipe peut voir le nombre d’étapes validées. Ces exercices ne modifient pas le score de candidature.','For signed-in learners, the academy keeps best results, attempt counts and progress dates per lesson. The team can see the number of completed steps. These exercises do not change the application score.');
  t.privacy.sections[4].p+=pick(' Pour les ateliers avancés, nous conservons votre meilleur résultat. Les tracés et scores du dernier examen envoyé, ainsi que la décision de l’équipe, figurent dans votre dossier.','We keep the best score for each advanced workshop. Your last submitted exam annotations, scores and the review decision are kept in your profile.');
  return t;
};
