# OùQuandQui — V123 · Continuité du parcours guidé

État du 29 novembre 2026. Le parcours prioritaire relie préparation, portion payante facultative, station, reprise et arrivée. Une interruption de l’application doit conserver l’étape déjà atteinte et ne doit pas transformer une arrivée finale en trajet à reprendre.

## 🛣️ Préparer, retrouver et confirmer

Une préparation enregistrée conserve son historique. Sa reprise ne lance ni GPS ni calcul automatiquement. La portion mémorisée doit être comparée et choisie de nouveau avant les stations ou le guidage. Un ancien prix, une gare déclarée ou une géométrie sauvegardée ne constitue pas une autorisation actuelle.

Le parcours complet vérifie cette reprise explicite, le choix de la portion puis l’arrêt carburant. Les préparations, profils, adresses et budgets enregistrés restent inchangés pendant le guidage. Un prix absent reste inconnu ; aucun achat ni paiement réel n’est déduit de la progression.

## ⛽ Conserver une station atteinte

Une station atteinte par le suivi existant reste l’étape courante après un passage dans une autre application. Le retour conserve le bouton « Repartir », la progression et la destination restante. Il ne recommence pas la première partie du trajet et n’active pas le GPS automatiquement.

Le parcours couvre une station avant la portion et une station ajoutée après son dépassement. Dans ce second cas, la reprise conserve la suite sans péage ; elle ne réintroduit pas la portion déjà parcourue. Les seuils de précision et de confirmation d’arrivée ne sont pas assouplis.

## ⏸️ Interrompre sans perdre l’étape

En cours de route, le passage en arrière-plan suspend toujours les indications et exige une reprise volontaire lorsque l’application redevient visible. À une étape déjà atteinte, il suspend les ressources tout en conservant cette étape. À la destination, il conserve l’état « Arrivée ».

Les demandes GPS, le maintien d’écran et la voix sont libérés. Un ancien retour GPS ne modifie pas l’état atteint. Une reprise d’étape est refusée si le trajet a été invalidé, si un calcul ou une déclaration est en cours, ou si l’application est masquée. Les rencontres et véhicules non qualifiés restent hors du périmètre de la portion choisie.

## 🛢️ Déclarer l’autonomie et repartir

À la station, l’autonomie reste facultative. Le bouton « Repartir » poursuit la prochaine étape sans inventer de plein. Une déclaration volontaire peut actualiser l’estimation avant cette reprise, après vérification ponctuelle de la position.

Si l’application passe en arrière-plan pendant la saisie, le formulaire se ferme et la déclaration inachevée n’est pas enregistrée. La station atteinte reste conservée. Une nouvelle ouverture exige une nouvelle saisie puis confirmation ; les litres à acheter, anciens budgets et préparations ne sont pas modifiés.

## 🏁 Terminer sans redémarrer

Après la confirmation d’arrivée par le suivi, « Arrivée » reste affiché même après plusieurs interruptions. Aucun bouton de reprise du guidage n’est proposé et les anciens retours GPS restent sans effet. La portion affiche « Trajet terminé » ; l’alerte demandant d’actualiser l’autonomie est retirée de cet écran terminé.

Le tracé et les informations de la session restent consultables jusqu’à sa fermeture. Fermer le guidage libère les ressources et rend le focus à son déclencheur. Repartir ailleurs nécessite une nouvelle préparation volontaire ; une simple interruption ne crée pas une nouvelle session.

## 🧪 Recette logicielle et Android

Les scénarios relient sauvegarde, rechargement, confirmation de portion, station, saisie d’autonomie interrompue, reprise, sortie de portion et arrivée. Les mêmes interruptions à l’étape et à l’arrivée sont contrôlées sur les trajets voiture IGN et OSRM. Les appels, annonces, ressources et données enregistrées sont observés séparément.

Les réseaux synthétiques servent aux transitions et aux erreurs. Les réponses publiques ORS archivées servent au rejeu de géométries réelles, sans nouveau calcul fournisseur. Les positions et les événements d’arrière-plan du banc sont simulés : ils ne qualifient pas l’antenne GPS, Android, Bluetooth, le verrouillage réel ou une route physique.

La recette Android V002 complète l’édition précédente conservée : passage réel dans une autre application à une station, retour après arrivée et portion facultative choisie avant le départ. Le rattachement tarifaire automatiquement vérifié, le plafond strict et la validation sur téléphone restent ouverts.
