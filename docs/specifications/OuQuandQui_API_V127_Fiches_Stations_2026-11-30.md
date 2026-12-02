# OùQuandQui — Fiches Stations pendant le Guidage

État V127 · 30 novembre 2026. Complément des exigences UX-02, UX-04, UX-05, UX-07 et FIC-01 à FIC-09. Le parcours reste : trajet, guidage, recherche volontaire de station, examen puis confirmation.

## Lecture Immédiate

Chaque station conserve son numéro, son adresse et ses badges regroupés. Le prix par litre, le carburant et le coût d’achat avec le carburant du détour sont mis en avant. La distance et le temps de conduite jusqu’à la station restent distincts du détour supplémentaire en kilomètres et minutes.

Le montant présenté n’est pas le budget complet du trajet. La mention « hors péages et autres frais » reste visible, ainsi que l’ancienneté du prix. Une valeur inconnue n’est pas remplacée par zéro. Aucun calcul, classement ou filtre n’est modifié par cette présentation.

## Informations Repliables

Le volet « Détails, horaires et services » est initialement replié. Il contient la position de référence datée, l’étape d’insertion, la décomposition du coût, les horaires et services déclarés, ainsi que les dates de déclaration du prix et de réception des données.

Ouvrir ou fermer ce volet ne relève pas le GPS, ne consulte pas de service et ne sélectionne pas d’arrêt. Les textes issus des sources restent inertes ; une adresse ou un service contenant du HTML est affiché comme texte.

## Alertes Visibles

La portée estimée, une autonomie inconnue et l’état des horaires restent visibles hors du volet. Une pause précédente non renseignée ne devient pas une heure d’arrivée connue. Un automate déclaré ou des horaires habituels compatibles ne garantissent ni disponibilité du carburant ni accès physique.

Un arrêt hors de la portée estimée conserve sa demande de confirmation spécifique. Une comparaison périmée, une position déplacée ou un contexte changé interdisent toujours l’adoption selon les règles antérieures. Les messages de refus et d’interruption restent visibles.

## Examen et Confirmation

« Examiner cet arrêt » ouvre la proposition détaillée sans modifier le parcours. Le volet d’information peut y être consulté avant « Ajouter cette station puis reprendre le guidage ». Le retour à la liste et les actualisations de présentation conservent les volets déjà ouverts pour une station encore présente.

Les calculs et la position sont revérifiés à la confirmation. Un changement significatif d’estimation exige toujours une nouvelle confirmation. L’affichage plus court ne supprime aucun contrôle d’accès, de progression sur la portion payante ou de conservation des étapes.

## Comparaisons Précédentes et Accessibilité

Les résultats conservés après un refus GPS utilisent la même présentation. Leur caractère daté et leur lecture seule restent explicites ; aucun bouton ne permet d’adopter une ancienne comparaison. Les dates, les prix et la limite de consultation ne sont pas prolongés.

Les volets utilisent les commandes natives du clavier. Les contrôles restent utilisables sur petit écran et avec un texte agrandi. La fermeture de la fenêtre reste accessible pendant le défilement ; elle rend le focus au guidage, sans le relancer.

## Vérifications et Recette Android

Les vérifications portent sur les données essentielles visibles, le détail consultable sans requête, les alertes avant confirmation, la conservation des volets, les textes externes inertes, les anciens résultats et le texte agrandi. Les parcours de recherche, de portion choisie et de reprise restent contrôlés séparément.

La recette Android V003 complète la fiche V002 avec l’examen compact, les informations repliées et la reprise après interruption. Les essais de navigateur et les positions simulées ne remplacent pas cette observation physique. Les éditions précédentes, le retour vocal antérieur, les limites tarifaires et la validation Android encore ouverte sont conservés.
