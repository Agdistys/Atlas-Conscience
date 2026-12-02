# OùQuandQui — V120 · Comparer le coût et le temps d’une portion payante

État du 29 novembre 2026. Complément du cahier des charges : comparer le parcours complet sans péage et le parcours complet comprenant la seule portion choisie. La source tarifaire reste déclarée ; aucun paiement certifié n’est créé par ce calcul.

## ⏱️ Temps gagné et budget estimé

Avant « Choisir ce trajet », une même comparaison présente distance, conduite, carburant, péage et budget estimé pour les deux parcours. Le résumé exprime les minutes gagnées ou supplémentaires et l’écart de budget en euros. Le temps n’est jamais converti en euros par heure. Aucun parcours n’est adopté ou recommandé automatiquement selon le signe de ces écarts.

La comparaison porte sur les trajets complets calculés, avec leurs approches et leur portion payante. La durée reste hors trafic et pauses. Un écart inférieur à une minute est présenté comme tel ; une différence financière inférieure à un demi-centime apparaît comme un budget identique au centime, sans fausse économie affichée.

## ⛽ Hypothèse commune de carburant

Le volet « Carburant » reprend la consommation et le prix de référence du budget courant. Ces deux valeurs peuvent être ajustées pour la comparaison. Une même hypothèse s’applique aux deux routes : distance routière en kilomètres × consommation déclarée en L/100 km ÷ 100 × prix de référence en €/L. Le montant concerne le carburant consommé pendant le trajet, pas l’achat d’un plein complet.

La consommation admise est comprise entre 1 et 100 L/100 km ; le prix entre 0,001 et 10 €/L. Une valeur vide signifie non renseignée. Zéro, une valeur invalide ou hors bornes ne sont pas des hypothèses gratuites. Les montants et écarts gardent leur précision jusqu’à l’affichage ; les composantes ne sont pas arrondies avant la somme.

Exemple arithmétique : sans péage, 120 km et 120 min ; avec la portion, 100 km et 90 min. Pour 6,2 L/100 km, 1,80 €/L et un péage déclaré de 2,70 €, les budgets sont respectivement 13,39 € et 13,86 €. La comparaison indique 30 min gagnées pour environ 0,47 € de plus. Cet exemple n’est pas un tarif routier ou un trajet réel certifié.

## 💰 Informations manquantes et couverture

Le budget total et son écart ne sont affichés que si le carburant et le prix de la portion sont disponibles. Sans prix de péage, le coût de carburant peut être visible mais le total reste « Incomplet ». Sans prix de carburant ou consommation, le tarif de péage et la durée restent visibles sans total supposé. Un tarif sourcé égal à zéro reste distinct d’un tarif absent.

Le prix issu des gares déclarées conserve la qualification DECLARED_NOT_ROUTE_VERIFIED. Le budget est explicitement conditionnel à ces gares ; il ne garantit pas le montant effectivement payé. Les informations de source, date, sens et classe restent accessibles dans le volet du péage. Le zéro de la route sans péage correspond aux exclusions contrôlées dans le réseau routier utilisé, pas à une inspection physique.

## ✅ Adoption et préservation des données

Modifier le carburant actualise les chiffres localement, sans nouvel appel au service de routage. Fermer ou annuler la comparaison conserve le trajet, le budget, les préparations, les adresses et le profil courants. Seul « Choisir ce trajet » reprend les valeurs de carburant dans le budget du trajet adopté. Une modification du prix courant ou de sa fraîcheur pendant la comparaison interdit une adoption silencieuse et impose sa réouverture.

Un changement de gares, d’accès, de classe ou de trajet invalide la proposition et ses anciens totaux. La revalidation du tarif et de la durée de validité du parcours reste obligatoire. Les valeurs incohérentes de carburant empêchent la confirmation ; des champs volontairement vides permettent un trajet à budget incomplet. Le format des préparations enregistrées reste inchangé ; mémoriser les montants exige toujours l’accord de conservation du budget.

## 🚧 Plafond strict indisponible

Le champ « Plafond péage » est désactivé et annoncé indisponible avant le calcul de la portion. Une estimation déclarée ne constitue pas un plafond garanti. L’interface explique cette limite dans le même volet ; les contrôles internes continuent à refuser un plafond sur un montant inconnu ou non certifié, même si le champ est modifié artificiellement.

Cette évolution n’ajoute ni fournisseur, ni compte, ni coût. Le site demeure sur GitHub ; le routage utilise le relais gratuit existant. Les données de profil et d’adresse ne sont pas envoyées pour effectuer la comparaison arithmétique.

## 🧪 Recette et limites

La recette couvre les deux parcours complets, le calcul sans double comptage, les décimales, les différences positives et négatives, les données manquantes, le tarif zéro, les entrées invalides, l’absence de modification des sources et la conservation de la qualification déclarée. Les scénarios navigateur vérifient la reprise du budget après adoption, l’annulation, les changements concurrents, l’invalidation des gares, l’absence d’appel de routage lors d’une édition du carburant, l’accessibilité et le texte agrandi.

La qualification publique rejoue des réponses openrouteservice déjà capturées pour Chanas–Tain ; elle vérifie l’interface publiée, le budget adopté et le guidage simulé. Ce rejeu ne constitue ni une nouvelle mesure du réseau, ni un passage physique au péage, ni un essai Android en circulation. Les rapports de livraison consignent séparément les résultats locaux, les vérifications GitHub et le contrôle de l’aperçu.
