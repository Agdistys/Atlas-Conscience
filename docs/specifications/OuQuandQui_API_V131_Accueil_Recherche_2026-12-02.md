# OùQuandQui — V131 · Carte, recherche et réglages

## 🗺️ Accueil et navigation

La carte est la première vue, sur ordinateur et téléphone. Le bouton « Rechercher une adresse ou un arrêt » ouvre la recherche unifiée. Le menu « Ouvrir une rubrique » donne accès au trajet, à Station, au Covoiturage, au carnet, aux informations routières et au profil. Les formulaires détaillés restent accessibles plus bas ; le menu y conduit sans lancer de calcul. Avant calcul du trajet, Station et Covoiturage expliquent cette étape et conduisent à la préparation.

Les aides générales sont regroupées près des titres : une seule commande d’information pour chaque rubrique concernée, notamment trajet, déplacements, carte, options, horaire et préférences. Les boutons à fond ambre portent un texte sombre, y compris leurs libellés secondaires. La barre inférieure et les commandes de guidage existantes restent disponibles.

## 🔍 Adresses, favoris et récentes

La recherche textuelle consulte IGN uniquement après validation du formulaire. Une frappe filtre les favoris et les adresses récentes localement. Un nom ambigu conserve le choix explicite du lieu. Choisir un résultat prépare l’arrivée avec ses coordonnées et sa provenance ; aucun trajet ni guidage ne démarre implicitement. Modifier une recherche, l’annuler ou fermer sa fenêtre invalide ses réponses tardives.

Les vingt dernières adresses choisies depuis la recherche sont conservées dans ce navigateur, séparément selon l’environnement public ou d’essai. Un bouton les efface sans effacer les favoris. Une copie illisible reste préservée jusqu’à un effacement volontaire ; un stockage refusé est signalé. Les favoris et leurs dossiers utilisent le carnet existant. Aucun carnet complet n’est transmis à un fournisseur.

## 🛒 Lieux utiles à la demande

Accès rapides : supermarché, eau potable déclarée, toilettes, distributeur de billets et essence. L’essence conduit à la recherche DGCCRF sur le trajet. Les quatre autres catégories consultent gratuitement OpenStreetMap via l’instance Overpass Private.coffee, après choix explicite du centre de la carte, du départ ou de l’arrivée d’un trajet calculé. Aucun GPS n’est demandé par cette recherche.

Chaque requête couvre un rayon de trois kilomètres à vol d’oiseau et au maximum cent éléments. Les résultats sont triés par proximité géographique, sans prétendre fournir un accès routier. Les accès déclarés privés ou interdits sont exclus. L’eau exige la catégorie « drinking_water » et exclut une déclaration contraire ; une fontaine quelconque n’est pas assimilée à de l’eau potable. La potabilité actuelle reste à vérifier sur place. L’absence de résultat ne prouve pas l’absence d’équipement.

Une fiche permet de choisir le lieu comme arrivée, de le repérer sur la carte et de l’enregistrer dans un dossier d’adresses. Horaires, accès, caractère payant et accessibilité sont affichés comme déclarés ou non renseignés. Les textes externes sont insérés comme texte, sans exécution HTML. La date de consultation est distincte de celle de la base OSM et ne certifie pas l’actualisation de chaque équipement.

La consultation est ponctuelle : cache en mémoire de cinq minutes, dix recherches au maximum conservées, délai minimal entre requêtes et aucune relance automatique. Quota, réponse partielle, panne, délai dépassé et absence de lieu restent distincts. Aucune clé, compte visiteur, abonnement ou solution payante de repli. L’instance Private.coffee autorise gratuitement les applications, y compris commerciales, sans inscription. Elle fournit le service sans garantie et demande de borner les requêtes. Le centre transmis est arrondi à trois décimales (environ 100 m), sans nom de personne ni adresse textuelle. Aucun basculement automatique vers un autre opérateur. Les conditions et la confidentialité sont liées depuis la recherche et les réglages. Référence : [Overpass Private.coffee](https://overpass.private.coffee/).

## ⛽ Profil et réglage ponctuel

Station et Covoiturage sont deux entrées distinctes. Dans Station, « Mon réglage prédéfini » reprend le carburant, la consommation et la quantité à acheter du véhicule actif dans le profil. « Modifier mon profil » mène directement à l’éditeur du véhicule. « Réglage ponctuel » modifie les critères de cette recherche sans réécrire le profil. Une nouvelle recherche est nécessaire après changement des critères ; aucun résultat ancien n’est présenté comme recalculé.

La capacité du réservoir devient un champ facultatif du véhicule (1 à 2 000 litres), préservé à l’enregistrement et à l’export. Elle reste distincte des litres à acheter et du niveau restant : aucun plein ni aucune autonomie actuelle n’en est déduit. Pendant le guidage, le réglage prédéfini et le réglage ponctuel sont accessibles depuis Station ; les règles existantes de pause, de nouvelle position, de portée, de fraîcheur et de confirmation restent en vigueur.

## 👥 Signalements communautaires — axe suivant

Un service communautaire propre à OùQuandQui est réalisable ; les cartes Bison Futé n’en constituent pas un. Il n’est pas activé dans V131. Aucun bouton ne prétend prévenir les autres sans reçu de publication partagé.

Le premier périmètre proposé couvre obstacle, véhicule immobilisé, accident observé, travaux, chaussée dégradée ou glissante et animal sur la chaussée. Un signalement doit porter un type, une position confirmée, une date serveur, un sens de circulation et une échéance courte adaptée au type. Aucune identité de personne, photo de plaque, historique individuel de déplacements ou texte libre n’est nécessaire au premier périmètre.

Avant activation : stockage partagé gratuit séparé des calculs de trajet, plafond global de requêtes, déduplication, expiration automatique, suppression par l’auteur, confirmations indépendantes et retrait contesté. Un événement non confirmé doit être présenté comme tel. La proximité géographique seule ne suffit pas à annoncer un danger sur le trajet : sens, voie et progression sont à qualifier. Les essais utilisent un espace isolé, sans diffuser de fausses alertes aux conducteurs. Cloudflare existant est une piste autorisée en gratuit ; aucun déploiement communautaire n’est effectué dans ce lot.

## 🧪 Vérification et limites

Les nouveaux contrôles portent sur l’accueil, le contraste, les aides regroupées, l’absence d’appel à la frappe, les favoris, la conservation de provenance, l’historique effaçable, les réglages temporaires et la capacité du réservoir. Les recherches rapides couvrent les déclarations d’eau, les accès privés, la géométrie invalide, les réponses partielles, les quotas, le texte inerte et l’annulation des réponses tardives. Les parcours existants de carte/liste, de stations et de guidage restent vérifiés séparément.

La première interrogation réelle bornée d’Overpass à Lyon a répondu HTTP 502 ; ce résultat est conservé comme incident, pas comme validation du service. Une seconde consultation manuelle de ce premier opérateur puis une consultation de Private.coffee ont dépassé le délai ; aucune réponse de lieux réels n’est donc qualifiée à ce stade. Private.coffee est retenu pour ses conditions explicitement compatibles avec cette application ; ces essais ne garantissent pas sa disponibilité. Les validations réseau ultérieures sont consignées séparément. Les essais automatisés et relectures publiées ne constituent pas une recette physique Android. Aucun nouveau trajet personnel, fusion main, publication Webnode, abonnement ou changement du mode automatique en pause.
