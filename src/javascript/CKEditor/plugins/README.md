# Plugin Claude AI pour CKEditor 5

Ce plugin intègre l'intelligence artificielle d'Anthropic Claude directement dans l'éditeur CKEditor 5, permettant aux utilisateurs d'améliorer, résumer, traduire et traiter leur texte avec l'IA.

## Fonctionnalités

### Actions disponibles
- **Améliorer le texte** : Améliore la clarté, la concision et l'engagement du texte
- **Résumer** : Crée un résumé concis du texte sélectionné
- **Traduire** : Traduit le texte en français
- **Corriger la grammaire** : Corrige les erreurs grammaticales et d'orthographe
- **Développer** : Enrichit et développe le texte avec plus de détails
- **Prompt personnalisé** : Utilise une instruction personnalisée

### Interface utilisateur
- **Dropdown principal** : Menu déroulant avec toutes les actions Claude AI
- **Boutons individuels** : Accès rapide aux actions les plus utilisées
- **Indicateurs visuels** : Animation de chargement et notifications de statut

## Configuration

### Variables d'environnement
```javascript
// Définir la clé API Anthropic
process.env.ANTHROPIC_API_KEY = 'sk-ant-...'
// ou
window.ANTHROPIC_API_KEY = 'sk-ant-...'
```

### Configuration personnalisée
```javascript
// Configuration globale optionnelle
window.CLAUDE_AI_CONFIG = {
    defaultModel: 'claude-3-sonnet-20240229',
    maxTokens: 1500,
    toolbar: {
        showMainDropdown: true,
        showIndividualButtons: true,
        dropdownActions: ['improve', 'summarize', 'translate', 'custom'],
        individualButtons: ['claudeImprove', 'claudeSummarize']
    }
};
```

## Utilisation dans les configurations CKEditor

### Configuration complète
Le plugin est automatiquement inclus dans la configuration `complete` avec tous les boutons disponibles.

### Configuration avancée
Le plugin est inclus dans la configuration `advanced` avec un sous-ensemble de boutons.

### Boutons disponibles dans la barre d'outils
- `claudeAI` : Dropdown principal avec toutes les actions
- `claudeImprove` : Bouton d'amélioration rapide
- `claudeSummarize` : Bouton de résumé rapide
- `claudeGrammar` : Bouton de correction grammaticale

## Sécurité

Le plugin inclut des mesures de sécurité pour éviter l'envoi d'informations sensibles :
- Détection automatique de mots de passe, clés API et secrets
- Limitation de la longueur du texte envoyé
- Validation des patterns sensibles

## Fichiers du plugin

- `ClaudeAI.js` : Plugin principal
- `ClaudeAICommand.js` : Commande pour traiter les requêtes
- `ClaudeAIUI.js` : Interface utilisateur et boutons
- `ClaudeAIConfig.js` : Configuration et utilitaires
- `ClaudeAI.css` : Styles pour l'interface

## Dépendances

- `@anthropic-ai/sdk` : SDK officiel Anthropic pour JavaScript
- `ckeditor5` : Framework CKEditor 5

## Notes importantes

1. **Clé API requise** : Une clé API Anthropic valide est nécessaire pour utiliser le plugin
2. **Utilisation côté client** : Le plugin utilise `dangerouslyAllowBrowser: true` pour fonctionner côté client
3. **Limitations de rate limiting** : Respectez les limites de l'API Anthropic
4. **Sécurité** : Ne jamais exposer votre clé API dans le code source public

## Exemple d'utilisation

1. Sélectionnez du texte dans l'éditeur
2. Cliquez sur le bouton Claude AI ou utilisez le dropdown
3. Choisissez l'action désirée (améliorer, résumer, traduire, etc.)
4. Le texte sera automatiquement remplacé par le résultat de Claude AI

## Développement

Pour modifier le plugin :
1. Éditez les fichiers dans `src/javascript/CKEditor/plugins/`
2. Mettez à jour les configurations dans `src/javascript/CKEditor/configurations/`
3. Compilez avec `yarn build` ou `yarn dev` pour le mode développement
