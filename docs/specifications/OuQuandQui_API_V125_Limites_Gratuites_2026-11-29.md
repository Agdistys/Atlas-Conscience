# OùQuandQui — Limites Gratuites et Recherche de Stations

État V125 · 29 novembre 2026. Complément du cahier des charges : STA-02, UX-07, gestion des erreurs et continuité du guidage. Le site reste hébergé sur GitHub ; le relais openrouteservice/Cloudflare existant utilise les offres gratuites déclarées.

## Attente Selon la Limite Atteinte

Le service distingue la limite de dix calculs dans une fenêtre glissante d’une minute et celle de cent calculs par journée UTC. Ces plafonds sont partagés par les visiteurs ; ils ne représentent pas une allocation individuelle. Aucun plafond n’est relevé.

Le refus par minute indique le délai avant la libération de la réservation la plus ancienne. Le refus quotidien indique la prochaine remise à zéro UTC, affichée dans l’heure locale du navigateur. Ce moment autorise une nouvelle tentative volontaire ; il ne garantit pas la disponibilité du fournisseur. Une limite imposée par le fournisseur reste distincte de ces deux plafonds internes.

## Transmission du Délai

Le compteur conserve uniquement ses nombres et horodatages. Une réservation refusée n’envoie aucune demande à openrouteservice et ne consomme pas une nouvelle réservation. Le changement de journée ne supprime pas la fenêtre glissante d’une minute.

Le relais transmet la cause reconnue et le délai dans Retry-After, accessible au navigateur. Les délais sont bornés à vingt-quatre heures. Les réponses inconnues ou mal formées ne divulguent pas le texte du fournisseur. En l’absence de délai exploitable, un refus quotidien attend la prochaine journée UTC ; les autres refus appliquent une attente prudente de soixante secondes.

## Recherche et Reprise Volontaire

Avant le départ comme pendant le guidage, un quota interrompt la comparaison sans déclarer la station inaccessible. La candidate reste à comparer. Le trajet confirmé, les étapes et les résultats encore valides sont conservés. Une nouvelle pression pendant l’attente rappelle sa cause et son échéance, sans envoyer de calcul supplémentaire.

Aucun calcul ne redémarre automatiquement à l’échéance. Pendant le guidage, une position devenue ancienne doit être relevée de nouveau avant de poursuivre ; les seuils de fraîcheur, de précision et de passage de la portion payante restent identiques. Un quota ne permet jamais d’adopter un parcours incomplet.

## Réutilisation Bornée des Calculs

Le cache en mémoire de la page reste limité à douze calculs et soixante secondes depuis leur réception. Seuls les mêmes points exacts, le même véhicule et les mêmes évitements sont équivalents. L’ordre d’énumération des évitements ne provoque plus un calcul supplémentaire ; une option différente reste une autre demande.

Un calcul encore valide peut être réutilisé pendant une attente de quota, notamment pour confirmer une station déjà comparée. Sa consultation ne renouvelle pas son horodatage. Les réponses périmées ou reçues dans une chronologie incohérente ne sont pas utilisées. Aucun cache de trajet persistant ni contournement vers un autre fournisseur n’est ajouté.

## Vérifications et Portée

Le défaut initial a été reproduit : le compteur refusait la journée entière, mais le relais renvoyait une limite générique de soixante secondes. Les contrôles couvrent la fenêtre glissante, le changement de journée UTC, les demandes concurrentes, le délai lisible par le navigateur, les erreurs du fournisseur, les réponses mal formées et la conservation du cache strictement valide.

Les parcours navigateur vérifient la préparation et le guidage : attente par minute ou par jour, absence de nouvelle requête pendant l’attente, reprise volontaire après échéance avec position réactualisée et confirmation d’une station récemment comparée malgré un refus ultérieur. Les essais simulent les quotas ; le service public n’est pas volontairement épuisé. Les résultats de publication et de vérification sont consignés dans les preuves de la révision.

## Limites et Suite

Cette correction ne rend pas le service illimité. La réserve globale restante n’est pas exposée, et le cache disparaît avec la page. Une attente quotidienne peut rendre nécessaires de nouveaux calculs et une nouvelle confirmation du parcours après réouverture du service.

Le guidage utilise ici des positions simulées. L’essai Android physique reste à réaliser. Le prix des péages demeure conditionnel aux gares déclarées, sans rattachement tarifaire automatiquement certifié ni plafond strict. La prochaine étape porte sur la reprise des recherches interrompues pendant le guidage, avec un état de position et des résultats compréhensibles.
