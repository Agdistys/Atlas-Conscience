# V129 — Continuité du guidage après une perte GPS

NAV-GPS-04 · 30 novembre 2026. Priorité au trajet automobile et au guidage visible au premier plan sur Android. Les stations, favoris et autres options sont conservés ; leur enrichissement attend le premier palier de navigation.

## Défaut reproduit

Deux positions proches de l’arrivée, séparées par vingt secondes sans réception, pouvaient confirmer l’arrivée immédiatement à la seconde position. De même, deux observations d’écart avant une interruption pouvaient se cumuler avec la première position reçue ensuite et déclencher un recalcul trop tôt. Les instructions étaient bien masquées pendant l’incertitude, mais les confirmations en cours conservaient une partie de leur historique.

## Confirmation après interruption

Une erreur de position, une position périmée, une ambiguïté spatiale ou un saut non confirmé annule les confirmations en cours : proximité d’arrivée, nombre et début des observations d’écart. Un intervalle supérieur à quinze secondes entre positions valides les annule également, même si la surveillance périodique n’a pas pu s’exécuter entre les deux. La première nouvelle position réamorce la confirmation ; elle ne termine pas une ancienne séquence interrompue.

La progression déjà établie, la dernière position acceptée et l’étape courante restent conservées pour contrôler les sauts et retours en arrière. Une position dupliquée ou antérieure reste ignorée. L’arrivée nécessite toujours une proximité confirmée sur au moins deux secondes ; l’écart nécessite toujours trois observations sur au moins cinq secondes. Une arrivée ou étape déjà confirmée conserve son statut lors d’une interruption de l’application.

Une annonce interrompue par une perte GPS ou une pause est réannoncée une fois quand une indication redevient qualifiée, si les annonces sont activées. Les positions suivantes dans la même plage ne répètent pas la phrase. Une reprise visuelle seule ne permet pas de conclure que le son est audible : la sortie réelle reste à vérifier sur Android.

## Parcours et reprises

Le guidage reste volontaire au démarrage. Un écart confirmé permet le recalcul automatique en conservant les étapes restantes et les exclusions. Un échec du service de calcul est visible et la nouvelle tentative reste volontaire. Les réponses tardives après pause, fermeture ou remplacement de session ne doivent pas modifier la session courante. Une interruption GPS ne modifie ni le trajet préparé, ni les adresses, ni le profil, ni le budget.

## Qualification logicielle

Les preuves du lot distinguent la reproduction sur l’ancienne révision, les contrôles du modèle, les scénarios navigateur et la vérification de l’aperçu publié. La perte de signal, l’horloge, les positions, la voix et les réponses système sont simulées. Les sources routières archivées permettent des rejeux sans nouvel appel openrouteservice. Aucun essai physique ou trajet privé n’est déduit de ces résultats.

## Essai Android requis

La recette courte V004 porte uniquement sur la préparation, la voix, la position réelle, le maintien de l’écran, les interruptions, la progression et l’arrivée. Stations et péages ne sont pas nécessaires. Une première passe à l’arrêt précède un court parcours observé comme passagère. Les cas non rencontrés restent non testés. Les anciennes recettes et le retour vocal antérieur sont conservés.

Le guidage au premier plan est le périmètre du pilote. Le suivi continu écran verrouillé, en arrière-plan, le trafic communautaire et une précision d’arrivée comparable à Waze ne sont pas qualifiés. Une estimation de calendrier reste conditionnelle aux résultats matériels. À l’issue de la livraison et des contrôles, le prochain jalon est ce retour Android, suivi de la correction des écarts observés.

## Recette courte en cinq points

1. À l’arrêt : calculer une courte route vers un lieu public, ouvrir le guidage et tester la voix. Vérifier l’écoute réelle avant d’activer les annonces.

2. Dehors, à l’arrêt : autoriser le GPS, démarrer et attendre une position cohérente. Observer le maintien de l’écran pendant environ deux minutes.

3. À l’arrêt : changer d’application, puis revenir et reprendre volontairement. Tester le verrouillage séparément ; cette version met le guidage en pause.

4. Comme passagère : observer deux ou trois manœuvres sur un trajet connu, les distances et le moment des annonces. Noter les pertes de réception ou écarts naturels, sans les provoquer.

5. À destination : vérifier l’arrivée, sa conservation après un changement d’application, puis l’arrêt des annonces à la fermeture.

Retour : modèle Android et navigateur si disponibles ; pour chacun des cinq points, « observé conforme », « écart observé », « indisponible » ou « non testé ». Décrire les écarts sans adresse ni trace privée. La fiche V004 précise les attentes et reste conservée avec les recettes précédentes.
