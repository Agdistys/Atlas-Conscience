# OùQuandQui — V121 · Choisir les accès sur la carte, dans le sens du trajet

État du 29 novembre 2026. Complément de la sélection d’une portion payante : repérer les accès candidats, choisir une entrée et une sortie dans le sens du parcours, puis comparer avant d’adopter. Le prix conserve sa qualification propre ; un repère sur la carte ne certifie pas un passage physique.

## 📍 Repères d’accès sur la carte

Ouvrir « Choisir les accès » affiche les échangeurs candidats sur la carte de comparaison. Les repères A1, A2… suivent le sens du trajet. Ils correspondent aux mêmes noms dans les menus d’entrée et de sortie. Leur position vient de l’inventaire public, au point le plus proche de la portion parmi les positions documentées. Cette position reste distincte du point routier utilisé pour calculer l’approche.

Sélectionner un repère ouvre deux actions : « Entrer ici » et « Sortir ici ». Une action renseigne le menu correspondant et lui rend le focus. Le repère choisi change d’apparence. Le clic ne lance aucun calcul, ne remplace pas le trajet courant et ne modifie aucune donnée enregistrée. Le volet peut être replié pour masquer ces repères ; les menus restent une autre manière de choisir.

Lorsque plusieurs accès se superposent à l’échelle affichée, un repère commun indique leur nombre. Son infobulle conserve chaque accès et ses actions séparément ; le regroupement est recalculé lors du zoom. Le schéma de secours applique aussi ce regroupement. Les positions d’origine et les identités restent inchangées.

Les repères A d’accès, les repères P de rapprochement tarifaire et les limites de la portion ont des fonctions distinctes. Les noms de l’inventaire sont affichés comme texte, sans interprétation de contenu HTML. Un inventaire absent, ambigu ou sans candidat ne produit pas d’accès inventé.

## 🧭 Ordre de circulation et choix incompatibles

Une entrée et une sortie doivent être distinctes et progresser dans le même sens, à la fois sur la portion et sur le parcours sans péage servant à l’approche. Le seuil conservateur existant de plus de 150 mètres entre leurs progressions est maintenu. Les propositions incompatibles sont désactivées dans les menus et les actions de la carte, avant tout appel au moteur. Le bouton de comparaison reste indisponible pour une paire incohérente ; les contrôles internes refusent également une paire injectée artificiellement.

Il est possible de choisir seulement une entrée, seulement une sortie, ou les deux. « Début de la portion entière » et « Fin de la portion entière » conservent la limite correspondante et permettent de retirer un choix pour élargir les possibilités. Les kilomètres indiqués dans les menus sont comptés depuis le début de la portion initiale, pas depuis le départ du voyage.

Un trajet retour possède son propre ordre, ses propres approches et son propre tarif. Aucun prix aller n’est recopié dans l’autre sens. Le classement des repères est recalculé à partir du parcours concerné.

## ✅ Comparaison, validation et adoption

« Comparer ces accès » calcule les approches sans péage et la portion raccourcie. La continuité exacte des raccordements, les exclusions demandées, la fraîcheur du réseau, les limites choisies et le cœur commun orienté de la portion sont contrôlés. Un changement d’accès invalide l’ancienne proposition, ses gares déclarées et ses montants. Le trajet courant reste conservé jusqu’à « Choisir ce trajet ».

La nouvelle portion doit encore être sélectionnée et calculée avant adoption. La comparaison existante présente les trajets complets, le temps et le budget. Sans prix de péage ou hypothèse de carburant, les informations manquantes restent inconnues et le budget incomplet. Une estimation déclarée ne devient pas un prix de passage certifié ; le plafond strict demeure indisponible.

Annuler, fermer, changer de classe ou revenir à la portion entière ne doit pas restaurer silencieusement une ancienne confirmation. Une panne, un refus du moteur ou une limite du service conserve le trajet antérieur. Aucun nouvel abonnement ni fournisseur n’est ajouté ; les calculs utilisent le relais gratuit existant et le site reste sur GitHub.

## ♿ Carte, clavier et affichage réduit

Les repères possèdent un nom accessible comprenant leur numéro et le nom de l’accès. Ils sont activables au clavier ou par pression tactile. Sur une tablette utilisant une souris, le repère reste stable pendant l’appui afin de conserver le clic. Les infobulles apparaissent directement avec leur contraste définitif. Les actions incompatibles restent désactivées aussi dans l’infobulle. Après un choix, le focus retourne au menu modifié ; la fermeture rend le focus au bouton d’origine.

Lorsque la carte Leaflet n’est pas disponible, le schéma conserve des repères sélectionnables et les deux actions. Les menus restent disponibles. Les vérifications couvrent les formats téléphone, tablette de 768 pixels et écran large, le texte agrandi et l’absence de débordement horizontal. Elles ne remplacent pas un essai tactile sur un téléphone Android physique.

## 🧪 Qualification publique bornée dans les deux sens

Deux essais réels ont été exécutés le 29 novembre 2026 avec des coordonnées routières publiques fixes et le relais openrouteservice existant. Valence vers Lyon, entrée près de Tain puis sortie près de Chanas : dix réponses de routage réussies et un trajet adopté de 106,7 km, environ 111 minutes. Lyon vers Valence avec seulement la sortie près de Tain choisie : neuf réponses réussies et un trajet adopté de 103,9 km, environ 86 minutes. Les durées restent hors trafic et pauses ; aucun tarif n’a été confirmé dans ces deux essais.

Ces dix-neuf appels sont archivés séparément. Ils ont qualifié la chaîne de calcul déjà publiée avant l’ajout des repères interactifs. Les mêmes réponses sont ensuite rejouées pour vérifier la nouvelle interface et son aperçu publié, sans nouveaux appels de routage pour ce rejeu. Les coordonnées de départ et d’arrivée sont imposées dans le banc d’essai : cette recette n’évalue pas la recherche d’adresses. Aucun GPS personnel n’est utilisé.

Une réussite sur ces parcours ne qualifie pas toute la France, tous les échangeurs, les caravanes ou les poids lourds. La continuité du réseau calculé ne garantit ni l’état réel de la chaussée, ni l’accès physique, ni le prix payé. Les indicateurs de qualification générale du relais ne sont pas relevés sur la seule base de ces exemples.

## 🛠️ Recette et suite du chantier

La recette vérifie la sélection depuis les menus et la carte, les paires répétées ou inversées, les choix à une seule limite, les cibles proches regroupées, les pressions tactiles, l’invalidation des montants, le refus avant réseau, le fonctionnement au clavier et le schéma de secours. Elle distingue les contrôles unitaires, les essais navigateur, les vérifications GitHub, les deux calculs publics réels et le rejeu de l’interface publiée. Les sources, réponses et versions de livraison sont consignées dans l’atelier.

La suite prioritaire concerne le contrôle des approches autour des accès et la lisibilité de la portion pendant le guidage. Les essais physiques Android restent à réaliser. La qualification d’un tarif effectivement traversé et d’un plafond garanti reste séparée de l’estimation déclarée existante.
