# Visualiseur de Discussion

Ce projet est une interface simple pour visualiser des fils de discussion stockés en base de données.

## Fonctionnalités

- Affichage des messages style "Messaging App" (WhatsApp).
- Distinction visuelle entre les messages "human" (droite, vert) et "system" (gauche, blanc).
- Récupération des messages via `sessionID` dans l'URL.

## Utilisation

1.  Lancer le serveur de développement :
    ```bash
    npm run dev
    ```

2.  Ouvrir l'URL avec un `sessionID` :
    http://localhost:3000/?sessionID=33783199808

## Structure

- `app/page.tsx` : Page principale qui récupère l'ID de session.
- `components/ChatInterface.tsx` : Composant principal de l'interface de chat.
- `components/MessageBubble.tsx` : Composant pour l'affichage d'un message individuel.
- `lib/data.ts` : Logique de récupération des données (actuellement mockée).

## Base de Données

La connexion PostgreSQL sera implémentée dans `lib/data.ts` une fois les paramètres fournis.
