# OùQuandQui — V122 · Repérer la portion pendant le guidage

État du 29 novembre 2026. La portion payante choisie devient identifiable pendant le guidage : approche, portion en cours et suite sans péage. Ces repères complètent les manœuvres du moteur routier. Ils ne certifient ni un passage physique, ni une barrière de paiement, ni un tarif.

## 🧭 Avant, pendant et après la portion

Un bandeau compact indique « Avant la portion », « Portion payante » ou « Après la portion ». Avant le début, il affiche la distance restante au début de la portion calculée. Pendant celle-ci, il affiche la distance restante à sa fin. Après son dépassement confirmé par le suivi existant, il indique que les péages restent évités sur la suite du tracé.

Les distances suivent la géométrie routière affichée, avec un arrondi adapté ; elles ne sont pas mesurées à vol d’oiseau. À proximité d’une limite, aucune distance négative n’est affichée. Les marges conservatrices du suivi restent inchangées : un point isolé, un saut GPS ou une proximité géographique ne deviennent pas une confirmation de passage.

## 🗺️ Carte et repères D / F

Le trajet principal conserve son tracé bleu contrasté. La portion payante porte en complément des pointillés ambrés. D et F désignent le début et la fin des arêtes payantes du parcours calculé. Ils ne désignent pas les gares tarifaires, les échangeurs candidats ou les barrières physiques.

Les mêmes repères sont présents dans le schéma de secours lorsque le fond de carte est indisponible. Le guidage ne dépend pas de leur activation : ils ne déclenchent aucun calcul, aucune modification du trajet et aucune demande supplémentaire de position. Le recentrage et les commandes existantes restent disponibles.

## 📋 Parcours textuel et manœuvres conservées

Dans les informations repliées, les parties sans péage et la portion payante sont listées avec leurs bornes kilométriques depuis le début du tracé actuellement affiché. Les instructions dont le segment recouvre la portion portent un badge « Portion payante ».

Les textes de manœuvre, leur ordre, les sorties de rond-point et les véritables étapes restent ceux du guidage validé. Un badge peut couvrir une instruction qui commence avant la limite ; il ne signifie pas que tout ce segment est payant. Le bandeau n’ajoute aucune manœuvre ni annonce vocale : la voix conserve la priorité aux indications routières existantes.

## ⏸️ Position incertaine et interruptions

Une distance dynamique exige une position récente et précise, acceptée par le suivi, ainsi que la même révision et le même reçu de progression. Pause, chargement, perte de position, ancienneté, ambiguïté ou échec de recalcul retirent la distance précédente. Le message devient « Suivi en pause », « Actualisation… » ou « Position à confirmer » selon le cas.

Le tracé préparé reste consultable comme référence. Une modification qui invalide le trajet masque ces repères. Aucun affichage d’un ancien compteur ne laisse croire que le suivi continue. Les profils, adresses, préparations et historiques enregistrés restent conservés ; aucune trace GPS supplémentaire n’est stockée.

## ↻ Recalcul et arrêt en station

Après recalcul avant la portion, les distances sont recalées sur la nouvelle approche. Pendant la portion, seul son suffixe autorisé subsiste : le point courant n’est pas présenté comme une nouvelle entrée. Après la portion, le parcours restant sans péage ne conserve ni ancien repère D/F ni surlignage payant.

L’ajout d’une station avant ou après la portion conserve les étapes réelles et recalcule les repères sur le trajet effectivement adopté. Une réponse refusée, ancienne, annulée ou limitée par le quota ne remplace pas ce trajet. Les gardes de continuité, d’orientation et d’évitement restent obligatoires. Les prix et budgets initiaux ne sont pas actualisés par ces indications de guidage.

## 🧪 Vérifications et suite

La recette couvre les trois phases, la pause, les positions imprécises ou anciennes, le changement de révision, les recalculs au milieu et après la portion, l’ajout d’une station, le quota, les informations textuelles, le schéma de secours et le texte agrandi. Les formats téléphone, tablette et ordinateur sont vérifiés séparément ; les manœuvres vocales et la conservation des données sont contrôlées.

Les réponses publiques archivées servent à vérifier l’interface sur des géométries routières réelles sans nouveaux appels de calcul. Les positions et la voix du banc restent simulées. Les preuves locales, les contrôles GitHub et l’aperçu publié sont distingués dans le suivi de livraison. Aucun essai sur Android physique, aucune nouvelle qualification générale du réseau et aucun tarif certifié ne sont déduits de ces tests.

La suite prioritaire consiste à préparer une recette Android cohérente du parcours guidé, de la portion choisie et de l’arrêt en station, puis à traiter les retours réels. Le rattachement tarifaire automatiquement vérifié et le plafond strict demeurent ouverts sans source suffisante.
