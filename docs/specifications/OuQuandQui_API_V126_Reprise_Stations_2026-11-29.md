# OùQuandQui — Reprendre une Recherche de Stations

État V126 · 29 novembre 2026. Complément des exigences STA-06, UX-07 et ERR-01 à ERR-05, dans le parcours trajet, guidage puis stations.

## Position et Comparaisons Datées

La position nécessaire à un nouveau calcul et la durée de consultation d’une comparaison sont distinctes. Avec une portion payante choisie, une position de plus de quinze secondes exige une actualisation avant de poursuivre les calculs. Les comparaisons restent consultables au maximum cinq minutes depuis leur position d’origine, sous réserve de la validité des prix. Les seuils antérieurs sont conservés.

Une horloge incohérente, une position imprécise ou une progression non confirmée ne permettent pas de contourner ces conditions. Le passage de la portion payante reste vérifié par les mêmes règles ; l’affichage d’une station ne constitue pas une preuve d’accès physique.

## Actualisation Volontaire

Lorsque la position a vieilli, la commande de continuation devient « Actualiser ma position et les stations ». Cette action relève une nouvelle position, recalcule la suite du trajet avec les mêmes options et consulte à nouveau les stations. Aucun relevé GPS ni calcul ne démarre simplement parce qu’un délai est écoulé.

Si la position devient ancienne entre l’affichage de la commande et son activation, la comparaison s’arrête et indique l’action d’actualisation nécessaire. Les étapes et le trajet confirmé restent conservés. Le choix d’une station exige toujours sa vérification et une confirmation explicite avant la reprise du guidage.

## Résultats Précédents

Une actualisation conserve les comparaisons précédentes dans un volet replié et daté. Si le GPS est refusé, la recherche interrompue ou le service indisponible, ce volet permet de consulter les informations encore valides. Il est en lecture seule et ne comporte aucune commande d’adoption d’un ancien arrêt.

Les dates de position, de réception et de prix ne sont pas renouvelées par cette conservation. Le volet disparaît lorsque les comparaisons expirent, lorsque les critères changent ou lorsque de nouveaux résultats les remplacent. Une seule série précédente est conservée dans la fenêtre ; aucune nouvelle donnée de trajet n’est enregistrée dans le profil.

## Motif Visible et Prochain Geste

Après une interruption, le motif revient dans la zone visible et reçoit le focus clavier, avant départ comme pendant la recherche guidée. Un refus de quota reste distinct d’un problème de position. L’expiration des comparaisons ne remplace pas le motif du refus par un diagnostic générique.

La nécessité d’une nouvelle position est présentée près de la commande de continuation. Les limites du service conservent leur délai et leur protection contre les requêtes répétées. Aucun redémarrage automatique, élargissement de zone ou remplacement silencieux du trajet n’est ajouté.

## Annulation et Changements de Critères

Une réponse GPS reçue après annulation ou après changement des critères ne relance pas la recherche et n’efface pas l’état courant. Les anciennes comparaisons ne sont pas présentées comme des résultats correspondant à de nouveaux critères.

La fermeture de la fenêtre conserve le guidage en pause. Les prix, budgets, adresses enregistrées et données du profil ne sont pas modifiés par la simple consultation de résultats précédents.

## Vérifications et Limites

Le défaut initial a été reproduit : une continuation après attente utilisait une ancienne position et affichait un message de passage non confirmé ; une nouvelle recherche avec GPS refusé supprimait les comparaisons visibles. Les vérifications couvrent l’actualisation volontaire, le refus GPS, la consultation datée, l’expiration, l’annulation, les réponses tardives, les changements de critères et le cadrage du motif sur petit écran.

Les positions de ces essais sont simulées. Les rejeux de sources routières et de stations archivées ne constituent pas une nouvelle qualification du réseau, des accès physiques ou des tarifs. Les résultats de publication sont consignés avec la révision inspectée. L’essai Android physique, le rattachement tarifaire automatiquement vérifié et le plafond strict restent ouverts.
