# App Central — La bible de la maison

## Intention

App Central doit devenir **le point unique qui regroupe toute la vie de la maison et de la famille**.

La refonte visuelle de la v6.26 est une première étape. La révolution demandée va plus loin : la tablette doit être **la place à être**, le point d’entrée de tous les carnets et de toutes les informations utiles.

L’objectif n’est pas d’ajouter un module de plus, mais de faire de l’écran central **le point de convergence de tous les modules**.

## Principes directeurs

- **Hors ligne d’abord** : les fonctions essentielles doivent continuer à fonctionner sans Internet.
- **Aucune donnée perdue** : les carnets et les historiques existants sont conservés.
- **Progression par étapes** : chaque étape est relue et validée avant la suivante.
- **Tablette d’abord** : lisibilité, grosses zones tactiles et organisation adaptée à un écran de 10,1 pouces.
- **Deux usages** : une vue complète pour les parents et une vue simple et ludique pour Hugo.
- **Sauvegarde locale** : export, import et restauration restent disponibles.

## Cartographie des modules

| Module | Contenu prévu | État actuel | Place dans l’écran central |
|---|---|---|---|
| Central / Aujourd’hui | Résumé du jour, alertes et actions rapides | À créer | Écran de départ |
| Tâches & routines | Tâches, responsables, récurrence, étoiles Hugo | Existant | Carte du nombre de tâches et accès à la liste |
| Repas & Nos plats | Menus, plats, photos et étapes | Existant | Repas du jour et lien vers la semaine |
| Courses & stock | Liste de courses, stock, scan et alertes | Existant | Articles à racheter et produits proches de la date |
| Agenda | Rendez-vous, récurrence et personnes | Existant | Prochain rendez-vous et aperçu de la semaine |
| Budget & factures | Dépenses, abonnements, plafonds et factures | Existant | Factures à payer et échéances |
| Maison & entretien | Maintenance, garanties et notes | Existant | Prochaine échéance d’entretien |
| Santé | Rendez-vous, traitements et contacts liés | Existant | Prochains rendez-vous, sans conseil médical automatisé |
| Contacts & anniversaires | Contacts, dates et cadeaux | Existant | Prochains anniversaires |
| Chronos & missions | Chronos et mission anti-bazar | Existant | Accès rapide |
| Notes & mémo | Notes et liste de notes | Existant | Dernière note ou rappel |
| Documents & infos pratiques | Wi-Fi, adresses, notices, contacts d’urgence et documents | À créer | Nouveau carnet relié au central |
| Projets & listes | Travaux, vacances, cadeaux et listes à préparer | À créer | Nouveau carnet relié au central |
| Mémoire & photos | Journal familial et photos locales | À créer | Nouveau carnet relié au central |
| Réglages & sauvegardes | Préférences, export, import et restauration | Existant | Accès depuis le central et les réglages |

## Écran central proposé

### Structure

```text
┌──────────────────────────────────────────────────────────────┐
│ App Central                         date • hors ligne • mode   │
├──────────────────────────────────────────────────────────────┤
│ Bonjour, voici ta maison                                     │
│ [Tâches] [Prochain RDV] [Repas] [Courses] [Factures]         │
├──────────────────────────────────────────────────────────────┤
│ Actions rapides                                              │
│ [+ Tâche] [+ RDV] [+ Repas] [+ Course] [+ Note / document]   │
├──────────────────────────────────────────────────────────────┤
│ Aujourd’hui       Cette semaine       Maison & famille       │
│ ...               ...                 ...                    │
├──────────────────────────────────────────────────────────────┤
│ Mémoire & documents                                          │
└──────────────────────────────────────────────────────────────┘
```

### Comportement proposé

- L’onglet **Aujourd’hui** devient **Central** et devient l’écran de départ.
- La liste détaillée des tâches reste disponible dans **Toutes les tâches**.
- Les onglets existants restent disponibles : aucune fonction n’est supprimée.
- En mode parent, le central affiche tous les indicateurs et tous les carnets.
- En mode Hugo, le central privilégie les grosses icônes, les tâches, les repas et les étoiles.
- Une recherche globale doit permettre de retrouver les tâches, plats, produits, contacts, notes et documents, avec des résultats regroupés par carnet.

### Cartes du résumé

1. Tâches à faire aujourd’hui.
2. Prochain rendez-vous.
3. Repas du jour.
4. Articles à racheter ou stock en alerte.
5. Factures à payer ou échéances à venir.

### Actions rapides

- Ajouter une tâche.
- Ajouter un rendez-vous.
- Modifier ou choisir le repas.
- Ajouter un article aux courses.
- Ajouter une note, un document ou un projet.

## Règles de données

- Le central doit lire les données existantes sans les dupliquer.
- Les nouveaux carnets seront ajoutés au même état local et aux mêmes sauvegardes.
- Les actions rapides doivent réutiliser les formulaires et les validations existants lorsque c’est possible.
- Les documents, photos et notes restent stockés localement selon les capacités du navigateur.
- L’export et l’import devront couvrir les nouveaux carnets.

## Feuille de route

### Étape 0 — Base et identité visuelle

Déjà livrée dans la v6.26 : base v6.25, thème clair chaleureux, mode nuit conservé et cache hors ligne mis à jour.

### Étape 1 — Écran central

Créer la structure du central et relier les modules existants : tâches, repas, courses, agenda, budget, maison et famille.

### Étape 2 — Nouveaux carnets

Ajouter les documents et informations pratiques, les projets et la mémoire/photos, avec sauvegarde et restauration.

### Étape 3 — Recherche et adaptation

Ajouter la recherche globale et affiner les modes parent et Hugo.

### Étape 4 — Finitions

Vérifier la tablette, les contrastes, les performances, les tests et le fonctionnement hors ligne.

## Hors périmètre de cette étape

- Pas d’intégration TAPO, Linky, Alexa, Ring, capteurs ou reconnaissance vocale.
- Pas de synchronisation directe en Wi-Fi.
- Pas de publication publique de l’application depuis le sandbox.
- Pas de suppression des carnets ou des vues existantes.

## Critères de validation

- Tous les modules sont accessibles depuis le central.
- Les fonctions existantes et les tests passent.
- L’application reste utilisable hors ligne.
- Les sauvegardes couvrent les nouveaux carnets.
- L’écran reste lisible sur une tablette de 10,1 pouces.
- Aucune donnée existante n’est perdue.

## Points à valider avant le développement

1. Faire de **Central** l’onglet de départ à la place d’**Aujourd’hui**.
2. Confirmer la priorité des nouveaux carnets : documents, projets, puis mémoire/photos.
3. Confirmer que la recherche globale arrive après le central et les nouveaux carnets.
