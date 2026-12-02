# OùQuandQui — V130 · Guidage connecté

## 🧭 Interface de navigation

Le guidage présente une manœuvre dominante, sa carte et l’arrivée estimée sous la carte. Quatre emplacements regroupent les commandes : Démarrer/Pause/Reprendre, Son, Station, Plus. Les commandes de reprise après étape et de recalcul manuel restent disponibles selon l’état. Le recentrage apparaît après déplacement manuel de la carte et disparaît au retour du suivi.

Plus rassemble autonomie, destination, adresses, informations routières, fin du guidage, étapes et réglages vocaux. Les avertissements GPS, de réserve et de panne audio restent visibles en dehors des informations repliées. Les réglages vocaux généraux retrouvent directement leur panneau.

## ⛽ Stations réelles

Station ouvre le moteur de recherche existant du guidage : position qualifiée, recherche volontaire, comparaison, détails et confirmation de l’arrêt. L’accès ne déclenche pas à lui seul une recherche. Les distances, prix, critères, fraîcheur, quotas, consentements et maintien de la portion payante suivent les contrats précédents. Une ouverture de panneau n’ajoute aucun arrêt automatiquement.

Le panneau explicatif de la maquette V001 est conservé comme étude historique ; il n’est pas utilisé dans l’application. La préparation conserve la recherche de stations sur le trajet et l’enregistrement des stations dans les favoris ou les dossiers d’adresses.

## 📓 Recherche et carnet

Le bouton Adresses ouvre le carnet existant dans une vue dédiée. La recherche locale ignore casse et accents et porte sur nom et adresse ; le filtre de dossier peut être combiné. Chaque résultat indique nom, adresse et dossier. Le choix Départ/Arrivée réutilise le lieu mémorisé et sa provenance, retire les anciens résultats et demande un nouveau calcul volontaire. Une adresse GPS temporaire ne peut pas être adoptée comme adresse fixe. Aucune requête géographique ou GPS n’est déclenchée par le carnet.

Un carnet vide se distingue d’un filtre sans résultat. La gestion des adresses et dossiers ouvre l’éditeur existant. Les textes enregistrés restent inertes. Aucun nouveau format de stockage ni migration n’est introduit.

En guidage, Destination ou Adresses demande confirmation avant d’arrêter le suivi. Annuler conserve le trajet et le GPS ; confirmer libère le suivi, puis ouvre le carnet ou sélectionne le champ Arrivée existant. Le calcul du nouveau trajet reste volontaire. Échap ferme seulement le panneau supérieur.

## ⚠️ Informations routières

Un panneau donne accès aux cartes officielles de trafic et de circulation hivernale de Bison Futé, à consulter à l’arrêt. Il ne transmet ni adresse ni position dans ses liens. Il indique explicitement l’absence d’alertes automatiques et de signalements communautaires dans OùQuandQui.

Le flux public du réseau national non concédé couvre notamment travaux, déviations, embouteillages et événements dangereux. Cette couverture ne représente pas toutes les routes françaises. Le raccordement au trajet, le sens de circulation, la fraîcheur, l’expiration et les alertes sonores restent à qualifier. Aucune absence de signalement n’est présentée comme une route sans danger. Aucun compte ou fournisseur supplémentaire n’est activé.

Sources consultées le 2 décembre 2026 : [catalogue officiel](https://transport.data.gouv.fr/datasets/evenements-routiers-sur-le-reseau-routier-national-non-concede), [conditions d’accès Bison Futé](https://www.bison-fute.gouv.fr/donnees-sur-le-rrn.html), [trafic actuel](https://www.bison-fute.gouv.fr/maintenant.html), [routes en hiver](https://www.bison-fute.gouv.fr/france,10526.html).

## 🔊 Voix et GPS

Le retour reçu confirme l’écoute de l’exemple vocal dans la maquette sur un appareil non précisé. Il ne constitue pas un essai du GPS réel, de l’arrière-plan, du Bluetooth ou du guidage Android sur route. Les résultats physiques précédents restent inchangés.

La cadence vocale et les confirmations GPS V129 ne sont pas modifiées. L’arrivée estimée utilise l’heure actuelle et la durée restante valide ; elle disparaît quand les indications sont suspendues. Elle reste hors trafic et pauses. Les estimations dépendent du moteur et de la qualité GPS.

## 🧪 Vérifications et suite

Contrôles prévus : taille des commandes à 390 px, paysage et texte agrandi, accessibilité automatique, recherche/dossiers/provenance, refus de texte actif, changement de destination confirmé, libération GPS, passage de minuit, absence d’appel implicite, stations et autonomie existantes. Revue visuelle et vérification de l’aperçu publié séparées des essais physiques.

La prochaine qualification porte sur le guidage réel Android et les annonces. L’intégration d’événements routiers automatiques devra faire l’objet d’un lot distinct avec preuves de couverture, position, direction et expiration. Le planificateur reste en pause ; cette livraison répond à une demande interactive.
