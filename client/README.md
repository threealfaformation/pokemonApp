# Poké-React — Phase 2 : UI/UX & Dashboard

> **Nouveau (à compléter en priorité)**  
> **User Dashboard / Admin Users** : compléter la partie “User Dashboard” où l’admin peut voir la liste des users, bannir / débannir et modifier les informations d’un user.  
> **Recherche & Filtrage global** : ajouter une fonctionnalité de recherche et de filtres qui soit disponible sur toutes les interfaces (Pokedex, Trainers, Zones, Admin).  
> **Espace User** : ajouter une navbar dédiée pour l’espace utilisateur (navigation Pokémon | Trainers | Zones | Profil | Logout).

Tu vas continuer le développement du **Front-end React** pour améliorer l’expérience utilisateur (UI/UX) et intégrer un **tableau de bord (Dashboard)** avec **Chart.js**.

---

##  — UI/UX & Accessibilité

### Objectifs
Mettre en place un **design system léger**, améliorer les **feedbacks utilisateur** (toasts, loaders, skeletons).

### Contenu

| Thème | Description | Objectif |
| :---- | :----------- | :-------- |
| **Design System** | Boutons, inputs, cartes, couleurs, typographie cohérente | Créer une interface homogène |
| **Feedbacks UI** | Toasts, skeletons, loaders | Améliorer l’expérience utilisateur |
| **Formulaires multi-étapes** | Navigation entre étapes (ex : ajout Pokémon en plusieurs écrans) | Rendre les formulaires plus ergonomiques |
| **Accessibilité (a11y)** | Roles ARIA, tabIndex, contrastes | Rendre l’UI accessible |
| **Performance** | `React.memo`, `useCallback` | Éviter les re-render inutiles |

###  Polissage de l’espace admin
- [ ] Ajouter un système de feedback (toast) après une action CRUD  
- [ ] Ajouter des skeletons pendant le chargement des données  
- [ ] Améliorer les formulaires ( validations, design clair)  
- [ ] Vérifier les roles ARIA et le focus clavier  
- [ ] Optimiser les composants avec `memo` / `useCallback`  

---

##  Tableau de bord avec Chart.js

### Objectifs
Créer un **dashboard analytics** affichant les **KPIs** principaux avec des **graphes dynamiques** issus de l’API (ou RTK Query).

### Contenu

| Thème | Description | Objectif |
| :---- | :----------- | :-------- |
| **KPIs** | Identifier les indicateurs clés (ex : nombre de Pokémon, zones, dresseurs) | Définir les métriques du dashboard |
| **Charts dynamiques** | Line, Bar, Doughnut, Card metrics | Visualiser les données |
| **Intégration API / RTK Query** | Récupération dynamique des datasets | Lier les graphiques à l’API |
| **Export CSV** | Exporter les statistiques | Permettre la sauvegarde locale |
| **Filtres dynamiques** | Par type, zone, période | Personnaliser l’affichage des données |

###  Dashboard Analytics
- [ ] Créer une page `Dashboard.tsx` avec plusieurs cartes et graphiques  
- [ ] Utiliser **Chart.js** pour afficher :
  - [ ] Un graphique en barres (répartition Pokémon par type)
  - [ ] Un graphique en lignes (évolution des dresseurs)
  - [ ] Un doughnut (zones les plus peuplées)
- [ ] Rendre les données dynamiques (depuis l’API / RTK Query)
- [ ] Ajouter un bouton **Export CSV**
- [ ] Ajouter des **filtres** (type, zone, date)
- [ ] Styliser le tableau de bord avec cohérence (responsive + animations légères)

---

##  User Dashboard / Admin Users (PRIORITAIRE)

### Objectifs
Permettre à l’admin de gérer les utilisateurs : visualiser, modifier, bannir/débannir et filtrer/rechercher.

### Features
- [ ] Page `UsersAdmin.tsx` listant tous les users (table ou cards)  
- [ ] Actions : Éditer user (modal ou page), Bannir / Débannir, Supprimer  
- [ ] Indicateurs : nombre total d’utilisateurs, utilisateurs bannis, activité récente  
- [ ] Recherche globale (barre) + filtres (rôle, statut bannis/actifs, date d’inscription)  
- [ ] Feedback (confirmation modale + toasts) pour chaque action critique

---

##  Recherche & Filtrage global

### Objectifs
Offrir une **barre de recherche** et des **filtres** réutilisables dans toutes les pages (Pokedex, Trainers, Zones, Admin).

### To-do
- [ ] Composant `GlobalSearch.tsx` (recherche par nom / id / type)  
- [ ] Hook ou context pour partager l’état de recherche entre pages  
- [ ] Composant `Filters` réutilisable (type, zone, date range, statut)  
- [ ] Intégration avec les endpoints backend (pagination + recherches côté serveur si nécessaire)

---

##  Espace User (UI)

### Objectifs
Améliorer l’expérience utilisateur côté front et navigation.

### To-do
- [ ] Ajouter une **navbar** utilisateur (Pokémons | Trainers | Zones | Profil | Logout)  
- [ ] Navbar responsive + menu mobile (hamburger)  
- [ ] Barre de recherche visible dans l’entête (pour navigation rapide)  
- [ ] Notifications / toasts pour actions utilisateur (ex : assignation Pokémon)

---

##  Résultat attendu

Une application **Poké-React** :
- Moderne, fluide et responsive  
- Avec un **espace admin complet et agréable à utiliser** (incluant gestion users)  
- Recherche et filtres disponibles globalement  
- Espace utilisateur doté d’une **navbar** et d’une navigation claire  
- Dotée d’un **dashboard interactif** et d’une interface **accessible à tous**

