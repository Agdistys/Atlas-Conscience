# OùQuandQui — Stations et Portion Choisie · V124

## ⛽ Comparer les arrêts avant et après

Une station peut être proposée avant ou après la portion payante retenue. Ses deux accès sont recalculés avec les péages évités ; la géométrie de la portion choisie est conservée. La proposition présente la distance, le temps et le détour avant confirmation. Un seul arrêt carburant est pris en charge dans ce parcours.

La qualification publique porte sur Lyon–Valence avec une sortie choisie à Tain. Deux coordonnées officielles DGCCRF ont été contrôlées : 69310004, boulevard de l’Europe à Oullins-Pierre-Bénite, avant la portion ; 26500004, place de l’Allet à Bourg-lès-Valence, après la portion. Les calculs produisent deux étapes navigables, sans péage supplémentaire hors de la portion. Il s’agit d’accès calculés, sans visite physique ni garantie d’entrée ou d’ouverture.

## 🚧 Écarter une candidate non accessible

Une réponse explicite du service signalant un accès réservé ou restreint écarte cette candidate de la comparaison. Un rattachement routier situé à plus de 20 mètres de sa coordonnée est également refusé. La limite reste inchangée ; aucun point routier plus éloigné n’est accepté pour obtenir un résultat.

Ces refus n’immobilisent plus la recherche sur la même station. Le décompte des candidates examinées avance et l’accès refusé reste absent des recommandations. Les autres stations reçues sont disponibles par la commande de continuation. Aucun résultat rejeté ne devient une station choisie, atteignable ou ouverte.

## ▶️ Continuer volontairement

La continuation compare une autre candidate à la fois lorsque la portion payante est active. Le trajet et l’arrêt déjà confirmés restent conservés jusqu’à l’adoption d’une nouvelle proposition. Cette règle s’applique avant le départ et à la recherche d’un arrêt depuis le guidage.

Un refus d’accès ne déclenche ni nouvelle recherche automatique, ni changement de route, ni remplacement du fournisseur. Les stations comparables conservent leurs numéros et leurs informations datées. La couverture affichée décrit uniquement les candidates reçues et examinées ; elle ne vaut pas recherche exhaustive.

## ⏳ Distinguer une limite de service

Un quota atteint, une panne du service, une réponse invalide, un réseau routier modifié ou une annulation ne prouvent pas que la station est inaccessible. La candidate reste alors en attente, la comparaison s’interrompt et les résultats antérieurs restent conservés. Une reprise exige une action volontaire et respecte le délai annoncé par le service.

Seule une réponse HTTP 422 portant le code explicite d’accès restreint reçoit cette qualification. Une erreur de même nom dans un autre état du service ne suffit pas. Les contrôles de géométrie, de raccordement, d’instructions et d’exclusions conservent leurs refus distincts.

## 🧪 Vérifications et provenance

Les données de stations ont été consultées dans le flux officiel DGCCRF. La qualification a utilisé des coordonnées publiques et un sous-ensemble explicite de deux stations. Neuf réponses routières initiales ont été archivées puis rejouées pour cinq nouveaux calculs d’accès et de raccordement. Une troisième coordonnée a fait l’objet d’un contrôle d’approche isolé, sans validation de parcours complet. Total : quinze calculs via le relais gratuit existant.

Les réponses archivées servent ensuite aux tests sans nouveaux appels de routage. Les parcours avec stations avant et après sont vérifiés séparément des refus synthétiques d’accès et des erreurs de quota. Le défaut de continuation a été reproduit sur la version précédente avant correction. Les captures vérifient la carte et les commandes ; les positions et interruptions du banc restent simulées.

Le contrôle complet a également révélé un déplacement de la fenêtre lors de l’appui sur un point de carte. Ce défaut a été reproduit près du bord inférieur : la prise de focus déplaçait le point avant le relâchement. Les cartes en fenêtre conservent désormais leur position pendant cet appui. Les points Vélo’v sont aussi sélectionnables avec Entrée ou Espace, avec retour à la fiche correspondante. Le contrôle couvre le pointeur et le clavier sans ajouter de requête réseau.

## 🧭 Limites et suite

Le point calculé à proximité d’une station ne certifie ni son entrée physique, ni la compatibilité d’un auvent, ni son stock. Les prix gardent leurs dates et l’estimation de péage reste distincte d’un paiement vérifié. Le plafond strict demeure indisponible sans source tarifaire suffisamment qualifiée.

Le site et les aperçus restent sur GitHub. Le relais openrouteservice/Cloudflare existant reste limité à son offre gratuite ; aucune clé n’est demandée aux visiteurs. La validation sur téléphone Android, la couverture d’autres accès et le rattachement tarifaire automatiquement vérifié restent ouverts. La recette Android V002 est conservée.
