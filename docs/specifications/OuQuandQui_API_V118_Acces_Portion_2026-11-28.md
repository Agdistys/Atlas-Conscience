# OùQuandQui — V118 · Choisir les Accès d’une Portion Payante

Complément du 28 novembre 2026 au cahier des charges et aux V110–V117. Les éditions antérieures restent conservées. France, voiture, trajet au plus rapide, classes tarifaires déclarées 1 ou 2. La classe tarifaire ne qualifie pas le gabarit ni un routage caravane ou poids lourd.

## ✂️ Choisir une Portion Plus Courte

Après comparaison avec un parcours sans péage et sélection d’une portion payante, « Choisir les accès » propose les échangeurs intermédiaires repérés. Une entrée, une sortie ou les deux peuvent être choisies. Une limite laissée sur « Début / Fin de la portion entière » conserve cette limite initiale. Deux accès choisis doivent être distincts et ordonnés dans le sens du trajet.

« Comparer ces accès » calcule une nouvelle géométrie. La portion raccourcie doit ensuite être sélectionnée, calculée avec ses indications, comparée et explicitement adoptée. Avant cette adoption, le trajet principal reste intact. « Revenir à la portion entière » restaure la comparaison initiale sans nouvel appel ; son adoption demande un nouveau calcul.

## 📍 Repères et Approches Gratuites

L’inventaire public MTE 2025 déjà embarqué fournit des échangeurs candidats, sans nouvelle collecte ni fournisseur supplémentaire. Un repère doit se situer à moins de 2,5 km de la portion, avec une position non ambiguë et à plus de 150 m de ses extrémités. Les 40 premiers candidats, ordonnés, sont affichés.

Chaque accès est ancré sur un sommet réel de la référence gratuite, à moins de 3 km du repère, hors des extrémités du trajet. Les passages proches ambigus sont écartés. Le centre d’une gare n’est jamais réputé accessible gratuitement par simple proximité. Les approches avant et après cet ancrage sont recalculées sans péage ; les autres exclusions restent actives. Les seuils sont des limites de qualification du pilote, pas une garantie de couverture nationale.

## 🛣️ Vérifier la Portion et le Guidage

Le calcul intermédiaire doit produire une seule portion payante. Chaque nouvelle limite payante doit se trouver à moins de 100 m du repère choisi. Le cœur du trajet doit suivre au moins 200 m consécutifs de la route payante initiale, exactement dans le même sens. Les bretelles différentes sont limitées à 3 km de chaque côté ; la nouvelle portion doit être au moins 100 m plus courte. Une limite initiale conservée doit correspondre exactement à l’ancienne.

Ces réponses servent à la comparaison, sans fabriquer de manœuvres. Le calcul final recalcule les trois parties : accès gratuit, portion payante exacte, sortie gratuite. Les instructions de raccordement proviennent du moteur et doivent suivre exactement les mêmes arêtes. Réseau commun, attributs routiers complets, raccordements exacts et réponses de moins de cinq minutes restent requis. Un écart refuse la proposition sans adopter un autre trajet.

## 💰 Prix et Confirmations

Changer d’accès efface la proposition précédente, les gares tarifaires et leur confirmation. Le prix de la portion entière ne se reporte pas sur la portion raccourcie. L’estimation facultative nécessite de choisir à nouveau les gares et de confirmer leur correspondance à toute la nouvelle portion.

Les références APRR/AREA et ASF restent déclaratives. Proximité cartographique et calcul routier ne certifient ni passage physique, ni association tarifaire automatique. Un prix absent reste inconnu. Une estimation déclarée ne satisfait pas un plafond strict. Les conditions gratuites du relais Cloudflare et d’openrouteservice demeurent inchangées ; aucune clé n’est demandée aux visiteurs.

## 💾 Stations, Préparations et Reprise

Une station avant ou après la portion conserve la géométrie payante choisie. Le guidage et sa progression utilisent les instructions du nouveau trajet confirmé. Aucune recherche de station ni activation GPS n’est déclenchée par le choix des accès.

La sauvegarde format 12 conserve la géométrie raccourcie comme historique, selon les règles V117. Les intitulés des accès intermédiaires ne constituent pas de nouveaux réglages persistants. À la reprise, nouvelle référence, sélection des accès si nécessaire, calcul et confirmations sont requis. L’ancienne géométrie et son prix ne sont pas réactivés automatiquement. Les formats 1–11 restent conservés.

## 🧪 Qualification et Échecs

Qualification sur des lieux publics Lyon–Valence : accès intermédiaires Chanas–Tain, environ 31,7 km payants, parcours composé d’environ 106,5 km et 110 minutes hors trafic et pauses. Trois réponses réelles ont qualifié les ancrages ; cinq réponses supplémentaires ont qualifié les trois parties et deux raccordements, avec 67 instructions. Ces valeurs décrivent cet exemple daté ; aucun tarif n’en est déduit.

Un premier essai vers le centre de la gare de Chanas a échoué et reste consigné. La méthode retenue utilise des points de la référence gratuite. Les essais automatisés couvrent les limites uniques ou doubles, le sens inversé, les données absentes, les changements de réseau ou de contexte, l’expiration, les quotas, l’annulation et les réponses tardives. Un échec n’entraîne aucune relance cachée, adoption ni suppression du trajet courant.

## 🧭 Limites et Suite

Le pilote peut refuser des accès réels lorsque les données ou les contraintes de correspondance ne permettent pas leur qualification. Il ne garantit pas l’ouverture physique, la signalisation ou les conditions de circulation. Aucun résultat simulé ne vaut essai routier.

Restent ouverts : rattachement automatiquement vérifié des gares aux tarifs, plafond strict, couverture élargie des accès et recette Android sur appareil physique. La prochaine étape logicielle concerne le lien entre les gares effectivement rattachées au tracé et leur estimation sourcée, sans assimiler proximité et passage. Les essais Android restent distincts des contrôles navigateur.
