# OùQuandQui — Recherche de Stations pendant le Guidage

État V128 · 30 novembre 2026. Complément des exigences UX-02, UX-04, UX-05, UX-07 et FIC-01 à FIC-09. Le parcours reste : trajet, guidage, recherche volontaire, examen puis confirmation d’un arrêt.

## Réglages Résumés

À l’ouverture, le carburant, les litres à acheter et la consommation sont visibles dans le résumé « Carburant et consommation ». Les champs se déploient à la demande. Les valeurs viennent de la préparation ; aucune modification du profil ou du trajet préparé n’est enregistrée.

« Quand faire le plein ? » reste directement accessible : au plus tôt, bon compromis proche ou distance choisie. La zone proche, la cible et sa tolérance apparaissent seulement pour le mode correspondant. Les réglages se replient à chaque nouvelle ouverture ; les valeurs de la préparation restent la référence de départ.

## Filtres Explicites

Le volet « Détour, autonomie et services » conserve tous ses champs. Son résumé indique les limites de détour renseignées, l’autonomie et sa réserve, la limitation de portée, le filtre d’horaires et le nombre de services requis. Zéro kilomètre de détour reste une limite explicite ; il ne devient pas une absence de filtre.

L’autonomie doit toujours correspondre à une estimation actuelle. La reprise d’une estimation du guidage reste volontaire ; le résumé de consommation est actualisé si cette confirmation la modifie. Les déclarations inconnues ne deviennent ni disponibilité ni accès physique assuré.

## Correction des Champs

Un champ requis vide, une valeur hors des bornes ou un filtre de portée sans autonomie empêche la recherche. Le volet contenant le champ invalide s’ouvre et le focus y est placé. En présence de plusieurs erreurs, le premier champ incorrect est présenté avant les suivants. La correction précède tout accès GPS et tout calcul.

Une quantité ou une consommation incorrecte est signalée « à vérifier » dans le résumé. Les autres erreurs restent dans le message de recherche visible. Ni l’ouverture d’un volet, ni le déplacement vers les résultats ne déclenche de consultation.

## Accès aux Résultats

Dès que des stations sont affichées, « Voir les stations » mène directement au titre de la liste, sous la carte. Le titre reçoit le focus pour permettre la poursuite au clavier. « Modifier la recherche » ramène au début des critères sans ouvrir de volet ni relancer la recherche.

Le nombre indiqué correspond aux stations actuellement affichées. Les résultats précédents en lecture seule restent dans leur volet daté distinct. Une modification de critères retire les résultats actifs et leur raccourci ; les réponses tardives d’une recherche interrompue ne les rétablissent pas.

## Continuité du Guidage

Les fiches compactes, les avertissements de portée et d’horaires, l’examen puis la confirmation explicite de l’arrêt sont conservés. La navigation dans la fenêtre ne modifie ni les étapes restantes, ni la portion payante choisie, ni les exclusions sur le reste du trajet.

Les seuils de position, la fraîcheur des prix, les limites gratuites et les conditions de reprise sont inchangés. Aucune recherche automatique ne suit une modification de champ, une expiration, une réouverture ou un retour aux critères. La fermeture rend le focus au guidage en pause.

## Vérifications et Limites

Les essais couvrent les volets au clavier, les résumés, les champs invalides repliés, les accès directs aux résultats, la modification pendant une attente GPS, le texte agrandi et la réouverture. Les parcours d’autonomie, de station, de portion payante et de reprise sont revérifiés sur ordinateur et petit écran.

Les essais utilisent des positions simulées et des réponses archivées. Aucun nouvel appel openrouteservice ni déploiement du relais n’est requis pour cette évolution. La recette Android V003 reste à observer sur appareil physique. Le rattachement tarifaire automatique et la garantie d’un plafond strict restent ouverts ; cette présentation ne les déclare pas disponibles.
