// Réglages de l'appli. Modifie ici (ne mets JAMAIS le jeton GitHub dans ce fichier).
window.CONFIG = {
  titre: 'Réveillon & Courses',

  // Dépôt GitHub qui héberge l'appli ET le fichier de données partagé
  owner: 'pattetra',
  repo: 'courses',
  branch: 'main',
  path: 'data.json',      // créé automatiquement à la première modification

  theme: 'bleu',          // 'bleu' (style app de courses) ou 'noel' (vert & or)

  pollSeconds: 30,        // fréquence de rafraîchissement automatique

  // Sections de l'onglet Réveillon (ordre d'affichage)
  sectionsReveillon: ['Apéritif', 'Entrées', 'Plat', 'Desserts', 'Épicerie & divers'],

  // Groupes de l'onglet Repas (ordre d'affichage)
  mealGroups: {
    reveillon: ['Apéritif', 'Entrées', 'Plat', 'Desserts', 'Orga · 2 jours avant', 'Orga · La veille', 'Orga · Jour J'],
    lendemain: ['Déjeuner', 'Dîner', 'Orga']
  },

  // Rayons de l'onglet Courses (ordre d'affichage)
  rayons: [
    'Fruits & légumes',
    'Boucherie & poissonnerie',
    'Crèmerie',
    'Épicerie',
    'Boissons',
    'Surgelés',
    'Maison & hygiène',
    'Autre'
  ]
};
