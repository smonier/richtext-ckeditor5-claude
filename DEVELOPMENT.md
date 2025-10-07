# Configuration de Développement CKEditor 5 avec Claude AI

## 🚀 Mode Développement Optimisé

Votre environnement de développement CKEditor 5 est maintenant configuré pour masquer l'avertissement de licence de développement et optimiser l'expérience de développement.

## ✅ Fonctionnalités Activées

### 🔧 Configuration de Développement
- **Licence de développement** configurée et avertissement masqué
- **Mode debug** activé avec logs détaillés
- **Hot reload** disponible pour un développement rapide
- **Variables d'environnement** correctement exposées

### 🤖 Plugin Claude AI
- **Intégration complète** dans la barre d'outils CKEditor
- **Mode développement** avec logs debug
- **Clé API Anthropic** configurée via .env
- **Actions disponibles** : Améliorer, Résumer, Traduire, Corriger, Développer

## 📋 Scripts de Développement

```bash
# Développement avec watch mode
yarn dev

# Développement avec debug activé
yarn dev:debug

# Développement avec hot reload
yarn dev:hot

# Build standard
yarn build

# Build de production
yarn build:production
```

## 🔑 Variables d'Environnement (.env)

```env
CKEDITOR_PRODUCTIVITY_LICENSE=eyJhbGciOiJFUzI1NiJ9...
ANTHROPIC_API_KEY=sk-ant-api03-...
NODE_ENV=development
```

## 🎯 Utilisation du Plugin Claude AI

1. **Sélectionnez du texte** dans l'éditeur CKEditor
2. **Cliquez sur le dropdown "Claude AI"** ou utilisez les boutons rapides
3. **Choisissez une action** :
   - 🔧 Améliorer le texte
   - 📝 Résumer
   - 🌐 Traduire en français
   - ✅ Corriger la grammaire
   - 📖 Développer le texte
   - ⚙️ Prompt personnalisé

## 🛠️ Debugging

### Console Logs
- `ℹ️ CKEditor 5 Development Mode configuré`
- `🤖 Plugin Claude AI chargé`
- `✅ Clé API Anthropic configurée`

### Debug Mode
Le mode debug est activé automatiquement en développement :
- Logs des commandes CKEditor
- Informations sur les plugins
- Messages d'état du plugin Claude AI

## 📁 Structure des Fichiers

```
src/javascript/CKEditor/
├── plugins/
│   ├── ClaudeAI.js           # Plugin principal
│   ├── ClaudeAICommand.js    # Commandes
│   ├── ClaudeAIUI.js         # Interface utilisateur
│   ├── ClaudeAIConfig.js     # Configuration
│   └── ClaudeAI.css          # Styles
├── configurations/
│   ├── config-complete.js    # Configuration complète
│   └── plugins-complete.js   # Liste des plugins
└── development.config.js     # Configuration développement
```

## 🔍 Troubleshooting

### Plugin Claude AI non visible
1. Vérifiez que la clé API est dans `.env`
2. Rechargez après compilation : `yarn dev`
3. Vérifiez la console pour les erreurs

### Avertissement de licence
L'avertissement est maintenant masqué automatiquement en mode développement.

## 🎨 Personnalisation

### Configuration Claude AI
Modifiez `src/javascript/CKEditor/plugins/ClaudeAIConfig.js` pour :
- Changer le modèle Claude utilisé
- Modifier les prompts système
- Configurer les boutons de la barre d'outils

### Mode Mock (Test sans API)
```javascript
// Dans ClaudeAIConfig.js
development: {
    mockMode: true // Activer pour tester sans API réelle
}
```
