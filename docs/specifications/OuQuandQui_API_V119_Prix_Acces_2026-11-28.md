# OùQuandQui — V119 · Prix des Accès Choisis

État du 28 novembre 2026. Complément au cahier des charges V5 et aux contrats V115 à V118. Le site reste sur GitHub ; les relais gratuits existants sont conservés. Aucun fournisseur supplémentaire ni activation payante.

## 💰 Proposition Tarifaire des Accès

Après le calcul d’une portion raccourcie, une estimation est proposée lorsque les deux gares repérées sur cette nouvelle portion correspondent à une paire tarifaire unique. Chaque accès intermédiaire choisi doit retrouver le même identifiant, le même nom et la même édition de l’inventaire. Son repère doit être à moins de 100 m de la limite correspondante ; le repérage sur toute la portion conserve son corridor de 30 m et le refus des passages ambigus.

La proposition affiche le prix de la classe sélectionnée. L’action « Proposer Chanas → Tain · 2,70 € » renseigne les gares ; leur confirmation reste décochée. Le calcul du trajet puis son adoption demeurent explicites. Le rapprochement et la consultation du catalogue embarqué n’ajoutent aucun appel de routage.

## 🧭 Cohérence et Limites

Un tarif manuel dont les gares diffèrent des accès rapprochés est refusé avant tout nouveau calcul. Le contrôle existe dans l’interface et dans la session de calcul. Un ancien couple de gares mémorisé ne remplace pas les accès choisis. Changer d’accès retire la proposition et sa confirmation ; revenir à la portion entière retrouve les règles de déclaration de cette portion.

Deux noms concordants et une proximité cartographique ne certifient ni une voie de circulation ni un paiement. Le rapprochement reste une aide à la déclaration. L’estimation conserve le statut DECLARED_NOT_ROUTE_VERIFIED ; le prix certifié reste inconnu et ne satisfait aucun plafond strict. Une voie parallèle peut rester dans le corridor : cette limite est explicitement testée. Aucune garantie de passage physique, d’état de la route ou de couverture nationale n’est ajoutée.

## 📚 Source et Exemple Public

La grille officielle ASF a été consultée de nouveau le 28 novembre 2026. Son empreinte est identique à celle du catalogue intégré. La ligne publiée Chanas → Tain indique 2,70 € en classe 1 et 4,10 € en classe 2, sans réduction. Ces montants proviennent de la ligne source ; aucun prix moyen au kilomètre ni symétrie du sens inverse n’est inventé.

Source : [grilles officielles VINCI Autoroutes](https://www.vinci-autoroutes.com/fr/conseils/autoroute-mode-demploi/tarifs-peage-vinci-autoroutes/) et [tableau ASF](https://public-content.vinci-autoroutes.com/PDF/Tarifs-peage-asf/Tarifs_ASF.txt), tarifs applicables au 1er juin 2026. La borne interne de consultation au 31 décembre 2026 reste une limite de l’application, pas une garantie de stabilité tarifaire. La classe dépend des caractéristiques déclarées du véhicule ; elle ne qualifie pas son routage.

## ❔ Prix Inconnu et Consentement

Une source manquante ou périmée, un sens absent, plusieurs correspondances, un repère éloigné ou une discordance d’accès empêchent la proposition. Le prix reste inconnu, sans devenir zéro. Le trajet peut être comparé sans estimation ; la sélection « Sans estimation » permet aussi d’écarter la proposition.

La sauvegarde du prix historique reste soumise au choix de conserver le budget. Le format 12 n’est pas modifié. Sans cet accord, la géométrie peut être sauvegardée tandis que le tarif reste absent. Un souvenir de prix n’est jamais une confirmation pour un prochain trajet.

## 🧪 Vérifications

Les contrôles couvrent les deux classes du pilote, les identifiants d’accès, les éditions d’inventaire, le sens, les limites du tracé, les noms multiples, les routes parallèles, les déclarations discordantes, l’absence de requête lors d’un refus et l’impossibilité de transformer l’estimation en plafond strict. L’interface est contrôlée au clavier, sur petit écran et avec ses protections d’adoption ; les tests globaux restent requis avant publication.

Le parcours public Lyon–Valence avec Chanas–Tain est rejoué à partir de dix réponses ORS archivées lors de V118 : 31,7 km payants, 106,5 km composés et 67 instructions. Ce rejeu vérifie le nouveau raccordement tarifaire et la sauvegarde volontaire, sans nouvel appel ORS ni nouveau constat sur le réseau. GPS simulé ; Android physique non testé. Un premier contrôle de sauvegarde attendait à tort un prix sans cocher la conservation du budget : le banc a été corrigé, la règle de consentement est conservée.

## 🔜 Qualification à Poursuivre

L’association automatique certifiée d’un paiement au parcours et le plafond strict restent ouverts. Les propositions peuvent être étendues seulement avec une source exploitable pour les gares, le sens et les tarifs concernés. La recette Android réelle du guidage reste distincte des simulations et ne bloque pas la poursuite du logiciel autorisé. Aucune fusion sur main ni publication Webnode ne fait partie de ce lot.
