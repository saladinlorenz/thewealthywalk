module.exports = L=>({
  polygon:{
    title:L('Tracer un polygone','Draw a polygon'),
    intro:L('Suivez le bord d’une silhouette en plaçant un point à chaque changement de direction.','Follow a silhouette by adding a vertex wherever the outline changes direction.'),
    tip:L('Touchez les coins dans l’ordre, sans revenir au premier. Le tracé se ferme automatiquement à partir du troisième point. Visez au moins 80 % de recouvrement.','Tap the corners in order without repeating the first. The path closes automatically at three vertices. Aim for at least 80% overlap.')
  },
  mask:{
    title:L('Peindre un masque','Paint a mask'),
    intro:L('Séparez un objet du fond, cellule par cellule. Laissez les trous et le décor intacts.','Separate the object from the background one cell at a time. Leave gaps and background untouched.'),
    tip:L('Couvrez toutes les cellules orange, sans déborder. Une cellule sélectionnée porte une coche. Une erreur de fond compte autant qu’une cellule oubliée.','Cover the orange cells without spilling over. Selected cells show a checkmark. Both missed cells and background selections reduce overlap.')
  },
  tracking:{
    title:L('Suivre un objet en vidéo','Track an object in video'),
    intro:L('Gardez la même cible pendant le déplacement de deux montgolfières.','Follow the same target as two balloons move across the frame.'),
    tip:L('Regardez la vidéo. Sélectionnez ensuite chaque image clé et touchez le centre de la montgolfière orange, au niveau du point blanc. La plus grande erreur détermine la note. Tolérance pour réussir, 20 pixels sur une image de 600 × 400.','Watch the video. Select each keyframe and mark the white dot at the center of the orange balloon. Your largest error determines the score. Stay within 20 pixels on the 600 × 400 image.')
  },
  cvat:{
    title:L('CVAT · Suivre un contour','CVAT · Track an outline'),
    intro:L('Créez une piste polygonale et contrôlez les images intermédiaires dans CVAT.','Create a polygon track in CVAT and check the frames between keyframes.'),
    url:'https://docs.cvat.ai/docs/manual/advanced/annotation-with-polygons/track-mode-with-polygons/',
    steps:L([
      'Dans une tâche vidéo de démonstration, choisissez la classe demandée et l’outil « Draw new polygon ». Choisissez « Track » pour suivre le même objet.',
      'Placez le premier sommet sur un détail facile à retrouver. Suivez les bords dans le sens horaire. Terminez avec « Done » ou la touche N.',
      'Avancez jusqu’à une image où le contour a changé. Avec Maj + N, redessinez la forme en partant du même détail et en gardant le même sens.',
      'Terminez le deuxième contour. Parcourez les images interpolées, surtout aux changements de direction. Corrigez les décalages et enregistrez votre travail.'
    ],[
      'In a sample video task, select the requested class and Draw new polygon. Choose Track to keep the same object across frames.',
      'Start at a recognizable feature. Trace clockwise around the boundary and finish with Done or N.',
      'Move to a frame where the shape has changed. Press Shift + N to redraw it, starting at the same feature and keeping the same direction.',
      'Finish the second outline. Review the interpolated frames, particularly at changes in direction. Correct any drift and save.'
    ]),
    questions:L([
      ['Quel mode conserve l’identité de l’objet ?','Shape','Track','Tag','Track relie plusieurs images d’un même objet.'],
      ['Où commencer le deuxième contour ?','Au même repère','À un point aléatoire','Au centre','Le repère initial et le sens de parcours aident à faire correspondre les sommets.'],
      ['Une forme glisse entre deux images clés. Que faire ?','Valider malgré tout','Changer la classe','Corriger sur une image intermédiaire','Une nouvelle correction réduit l’erreur entre les deux positions.']
    ],[
      ['Which mode preserves object identity?','Shape','Track','Tag','Track links the same object across frames.'],
      ['Where should the second outline begin?','At the same feature','At a random corner','In the center','The same starting feature and direction help match vertices.'],
      ['A shape drifts between keyframes. What now?','Accept it','Change class','Correct an intermediate frame','An additional correction reduces drift between positions.']
    ])
  },
  studio:{
    title:L('Label Studio · Segmenter une image','Label Studio · Segment an image'),
    intro:L('Préparez une annotation au pinceau et inspectez les contours dans Label Studio.','Create a brush annotation in Label Studio and inspect its edges.'),
    url:'https://labelstud.io/templates/image_segmentation',
    steps:L([
      'Dans un projet d’entraînement, importez une image non confidentielle. Dans les réglages de l’interface, choisissez le modèle de segmentation au pinceau.',
      'Vérifiez les classes disponibles. Le contrôle BrushLabels doit viser le champ Image. Dans une tâche déjà préparée, sélectionnez simplement la classe indiquée.',
      'Peignez le centre de l’objet avec un pinceau large. Zoomez, réduisez la taille du pinceau et terminez le long des contours.',
      'Utilisez la gomme pour les débordements. Vérifiez les trous, les bords et la classe avant de soumettre la tâche.'
    ],[
      'Import a non-confidential image into a practice project. Choose the brush segmentation template in the labeling interface settings.',
      'Check the available classes. BrushLabels must target the Image field. In a prepared task simply select the specified class.',
      'Paint the interior with a broad brush. Zoom in, reduce brush size and finish the edges.',
      'Erase spills. Review holes, edges and class before submitting the task.'
    ]),
    questions:L([
      ['Quel contrôle correspond au masque peint ?','Choices','TextArea','BrushLabels','BrushLabels associe les pixels peints à une classe.'],
      ['Comment traiter un bord fin ?','Agrandir le pinceau','Zoomer et réduire le pinceau','Changer de classe','Un petit pinceau limite les débordements.'],
      ['Le fond est visible dans un trou de l’objet. La consigne demande uniquement la matière visible.','Laisser le trou vide','Remplir le trou','Masquer toute l’image','Le fond visible doit rester exclu du masque.']
    ],[
      ['Which control creates a painted mask?','Choices','TextArea','BrushLabels','BrushLabels links painted pixels to a class.'],
      ['How do you handle a narrow edge?','Enlarge the brush','Zoom in and shrink the brush','Change class','A smaller brush limits spills.'],
      ['The background shows through a hole. Label only visible material.','Leave the gap empty','Fill the gap','Mask the whole image','The visible background stays outside the mask.']
    ])
  },
  exam:{
    title:L('Examen pratique de vision par ordinateur','Computer vision practical exam'),
    intro:L('Réalisez trois annotations inédites. L’équipe examine les tracés et les mesures avant de donner son avis.','Complete three new annotations. The team reviews your work and measurements before making a decision.'),
    tip:L('Travaillez seul. Vérifiez les trois réponses avant l’envoi. Un nouvel essai sera possible si l’équipe vous le propose. Cette évaluation interne ne garantit aucune mission.','Work independently. Check all three answers before submitting. You can retry if the team requests it. This internal assessment does not guarantee a project.')
  }
});
