// Liste de départ (PDF « Liste de courses — Réveillon, 9 personnes »).
// ⚠ Ne pas réordonner ni supprimer de lignes : les identifiants (rv001…) dépendent de l'ordre.
// Pour ajouter un article, mets-le à la FIN (ou ajoute-le directement dans l'appli).
window.SEED = (function () {
  const items = [];
  let n = 0;
  const add = (cat, name, qty) => items.push({
    id: 'rv' + String(++n).padStart(3, '0'),
    name, qty: qty || '', list: 'reveillon', cat,
    status: 'achat', by: '', ts: 0
  });

  const A = 'Apéritif';
  add(A, 'Mini-feuilletés', '18 (ou 2 pâtes + 6 saucisses cocktail)');
  add(A, 'Gougères', '190 ml eau, 60 g beurre, 115 g farine, 3 œufs, 90 g fromage râpé');
  add(A, 'Petits toasts', '9–12');
  add(A, 'Saumon fumé (apéro)', '120–150 g');
  add(A, 'Fromage frais', '80–100 g');
  add(A, 'Avocats', '2–3');
  add(A, 'Crevettes décortiquées', '250–300 g');
  add(A, 'Citrons (apéro/saumon)', '2');
  add(A, 'Tomates cerises', '9');
  add(A, 'Mini-mozzarellas', '9 (ou 1–2 boules)');
  add(A, 'Basilic', '');
  add(A, 'Olives', 'petit pot');
  add(A, 'Noix / pistaches', 'petit sachet');
  add(A, 'Chips', '1 paquet');

  const E = 'Entrées';
  add(E, 'Foie gras', '400–450 g');
  add(E, 'Pain brioché', '1');
  add(E, 'Chutney de figues ou confit d’oignons', '');
  add(E, 'Saumon fumé (entrée)', '400–450 g');
  add(E, 'Blinis', '18');
  add(E, 'Crème fraîche épaisse', '20 cl');
  add(E, 'Aneth', '');
  add(E, 'Charcuterie (jambon cru, rosette, chorizo)', '250–300 g');
  add(E, 'Cornichons', '');

  const P = 'Plat';
  add(P, 'Bœuf', '1,8–2 kg');
  add(P, 'Pâte feuilletée', '2 rouleaux (3 si pièce large)');
  add(P, 'Œuf (dorure)', '1 (+1 si gougères)');
  add(P, 'Moutarde (facultatif)', '');
  add(P, 'Champignons (duxelles)', '550–650 g');
  add(P, 'Échalotes (duxelles)', '2');
  add(P, 'Persil', '');
  add(P, 'Pommes duchesse', '2–2,3 kg');
  add(P, 'Champignons (sauce)', '400–450 g');
  add(P, 'Échalotes (sauce)', '1–2');
  add(P, 'Beurre', '25 g');
  add(P, 'Crème', '30 cl');
  add(P, 'Fond de veau / bouillon', '15 cl');
  add(P, 'Légumes (facultatif)', '1–1,2 kg');

  const D = 'Desserts';
  add(D, 'Bûche glacée', '1 (6–8 parts)');
  add(D, 'Mascarpone', '250 g');
  add(D, 'Crème liquide entière', '30 cl');
  add(D, 'Sucre', '80–100 g');
  add(D, 'Citrons (dessert)', '1–2');
  add(D, 'Lemon curd', '150–200 g');
  add(D, 'Biscuits à la cuillère', '1 paquet (environ 24)');
  add(D, 'Sucre pour sirop', '40–50 g');
  add(D, 'Décoration (facultatif)', '');
  add(D, 'Café', '');
  add(D, 'Chocolats / gourmandises', '');

  const X = 'Épicerie & divers';
  add(X, 'Sel, poivre, muscade', '');
  add(X, 'Huile d’olive', '');
  add(X, 'Papier cuisson / film alimentaire', '');
  add(X, 'Piques et petites verrines', '');
  add(X, 'Serviettes', '');
  add(X, 'Glaçons', '');
  add(X, 'Boissons', '');


  /* ── Repas (menu du réveillon). Même règle : n'ajoute qu'à la fin, ne réordonne pas. ── */
  const meals = [];
  let m = 0;
  const addM = (meal, cat, name, qty, note) => meals.push({
    id: (meal === 'reveillon' ? 'mr' : 'ml') + String(++m).padStart(3, '0'),
    meal, cat, name, qty: qty || '', note: note || '', done: false, by: '', ts: 0
  });
  const R = 'reveillon';

  addM(R, 'Apéritif', 'Mini-feuilletés saucisse', '18',
    '1½ à 2 pâtes feuilletées, 6 saucisses cocktail, 1 œuf.\nEnrouler les saucisses dans des bandes, couper, dorer et cuire 200 °C 15–20 min.\nOption : acheter prêts à cuire.');
  addM(R, 'Apéritif', 'Gougères au fromage', '18–20',
    '190 ml eau, 60 g beurre, 115 g farine, 3 œufs, 90 g fromage râpé, sel, poivre, muscade.\nChauffer eau/beurre/sel ; ajouter la farine, dessécher 1–2 min. Tiédir, incorporer les œufs un par un puis le fromage. Former des petits tas ; cuire 200 °C environ 20–25 min sans ouvrir au début.');
  addM(R, 'Apéritif', 'Toasts au saumon fumé et fromage frais', '9–12',
    '120–150 g saumon fumé, 9–12 toasts, 80–100 g fromage frais, citron, aneth.\nMélanger fromage frais, citron et aneth ; tartiner et ajouter le saumon. Réserver au frais.');
  addM(R, 'Apéritif', 'Verrines avocat-crevettes', '9',
    '2–3 avocats, 250–300 g crevettes, citron, 3 c. à soupe de fromage frais, sel/poivre, ciboulette.\nÉcraser l’avocat avec citron et fromage frais ; répartir, ajouter les crevettes et les herbes. Préparer le jour même et garder au frais.');
  addM(R, 'Apéritif', 'Brochettes tomate-mozzarella-basilic', '9',
    '9 tomates cerises, 9 mini-mozzarellas (ou 1–2 boules), basilic, huile d’olive.\nAssembler sur piques ; assaisonner juste avant.');
  addM(R, 'Apéritif', 'Olives, noix et chips', '');

  addM(R, 'Entrées', 'Foie gras sur pain brioché, chutney de figues', '400–450 g',
    'Foie gras 400–450 g, pain brioché toasté et chutney/confit d’oignons. Présenter sur plat et garder au frais.');
  addM(R, 'Entrées', 'Saumon fumé, blinis, crème citronnée et aneth', '400–450 g saumon · 18 blinis',
    'Saumon fumé 400–450 g, 18 blinis, citron, crème fraîche épaisse et aneth. Présenter sur plat et garder au frais.');
  addM(R, 'Entrées', 'Petit plateau de charcuterie à partager', '250–300 g',
    'Jambon cru, rosette/saucisson, chorizo, cornichons et olives. Présenter en petit plateau pour 3–4 personnes.');

  addM(R, 'Plat', 'Rôti de bœuf en croûte', '1,8–2 kg',
    '1,8–2 kg de bœuf (filet ou pièce adaptée), 2 rouleaux de pâte feuilletée (3 si pièce large), 1 œuf, moutarde facultative.\nVersion Wellington : 550–650 g champignons, 2 échalotes, beurre, persil.\nSaisir la viande, refroidir. Cuire champignons/échalotes jusqu’à évaporation complète, refroidir. Envelopper viande et duxelles dans la pâte, souder, dorer. Cuire four préchauffé à 200 °C, durée selon diamètre et cuisson ; thermomètre à cœur recommandé. Reposer 10–15 min avant découpe.');
  addM(R, 'Plat', 'Pommes duchesse', '2–2,3 kg',
    'Version pratique : surgelées, suivre le paquet et cuire au dernier moment sur plaques sans les serrer.\nMaison : purée, beurre, jaunes d’œufs, sel, muscade ; pocher puis dorer.');
  addM(R, 'Plat', 'Sauce aux champignons', '',
    '400–450 g champignons, 1–2 échalotes, 25 g beurre, 30 cl crème, 15 cl fond de veau/bouillon, sel, poivre, persil.\nFaire revenir échalotes/champignons ; ajouter le fond, réduire puis la crème. Épaissir doucement et servir à part.');
  addM(R, 'Plat', 'Légumes (facultatif)', '1–1,2 kg');

  addM(R, 'Desserts', 'Bûche tiramisu au citron', '8–10 parts',
    '250 g mascarpone, 30 cl crème entière, 80–100 g sucre, 1–2 citrons, 150–200 g lemon curd, 24 biscuits à la cuillère, sirop (15 cl eau, 40–50 g sucre, citron).\nFaire le sirop et refroidir. Fouetter mascarpone/sucre/zestes ; incorporer la crème montée. Imbiber rapidement les biscuits. Monter biscuits-crème-lemon curd en couches, finir par des biscuits. Réfrigérer au moins 6 h, idéalement une nuit. Décorer au démoulage.');
  addM(R, 'Desserts', 'Bûche glacée chocolat-vanille ou praliné', '6–8 parts',
    'Une bûche 6–8 parts, chocolat-vanille, praliné ou fruits rouges. Garder au congélateur et sortir selon les instructions du fabricant juste avant le dessert.');
  addM(R, 'Desserts', 'Café et chocolats', '');

  const O1 = 'Orga · 2 jours avant', O2 = 'Orga · La veille', O3 = 'Orga · Jour J';
  addM(R, O1, 'Faire les courses');
  addM(R, O1, 'Vérifier la vaisselle et les boissons');
  addM(R, O1, 'Préparer le chutney (si maison)');
  addM(R, O2, 'Préparer la bûche citron');
  addM(R, O2, 'Préparer les duxelles et la sauce');
  addM(R, O2, 'Préparer la table');
  addM(R, O3, 'Monter les verrines et les toasts');
  addM(R, O3, 'Dresser les entrées');
  addM(R, O3, 'Cuire le rôti et les pommes duchesse (au dernier moment)');
  addM(R, O3, 'Réchauffer la sauce');
  addM(R, O3, 'Sortir la bûche glacée au moment du dessert');

  return { v: 1, items: items, lists: [], meals: meals };
})();
