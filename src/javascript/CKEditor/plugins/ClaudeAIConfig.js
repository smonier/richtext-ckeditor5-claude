/**
 * Configuration pour le plugin Claude AI
 */
export const claudeAIConfig = {
    // Modèle Claude à utiliser par défaut
    defaultModel: 'claude-sonnet-4-5',

    // Nombre maximum de tokens pour les réponses
    maxTokens: 1000,

    // Configuration pour le mode production
    production: {
        enabled: true,
        debugLogs: false,
        showApiResponses: false,
        optimizePerformance: true
    },

    // Messages système par défaut pour chaque action
    systemPrompts: {
        improve: 'You are a professional writing assistant. Improve the given text while maintaining its original meaning, tone, and style. Make it more clear, concise, and engaging. Return only the improved text without any explanations or comments.',

        summarize: 'You are a summarization expert. Create a clear and concise summary of the given text that captures the main points and key information. Return only the summary without any explanations.',

        translate: 'You are a professional translator. Translate the given text to French while maintaining the original tone and meaning. Return only the translation without any explanations.',

        grammar: 'You are a grammar and language expert. Fix any grammatical errors, spelling mistakes, and improve the language clarity of the given text while maintaining its original meaning. Return only the corrected text without any explanations.',

        expand: 'You are a creative writing assistant. Expand the given text by adding relevant details, examples, and elaboration while maintaining the original tone and meaning. Return only the expanded text without any explanations.'
    },

    // Configuration des boutons de la barre d'outils
    toolbar: {
        // Afficher le dropdown principal
        showMainDropdown: true,

        // Désactiver les boutons individuels
        showIndividualButtons: false,

        // Boutons à afficher dans le dropdown
        dropdownActions: ['improve', 'summarize', 'translate', 'grammar', 'expand', 'custom'],

        // Aucun bouton individuel
        individualButtons: []
    },

    // Configuration de l'interface utilisateur
    ui: {
        // Afficher des notifications de statut
        showStatusNotifications: true,

        // Durée d'affichage des notifications (en ms)
        notificationDuration: 3000,

        // Afficher l'indicateur de chargement
        showLoadingIndicator: true
    },

    // Configuration de sécurité
    security: {
        // Longueur maximum du texte à envoyer à Claude
        maxTextLength: 5000,

        // Patterns de texte à exclure (expressions régulières)
        excludePatterns: [
            /password\s*[:=]\s*\S+/gi,
            /api[_-]?key\s*[:=]\s*\S+/gi,
            /secret\s*[:=]\s*\S+/gi
        ]
    }
};

/**
 * Fonction utilitaire pour obtenir la configuration Claude AI
 */
export function getClaudeAIConfig() {
    // Permettre la surcharge via la configuration globale
    const globalConfig = window.CLAUDE_AI_CONFIG || {};
    return { ...claudeAIConfig, ...globalConfig };
}

/**
 * Fonction pour valider la clé API
 */
export function validateApiKey() {
    const apiKey = ANTHROPIC_API_KEY || window.ANTHROPIC_API_KEY;
    if (!apiKey) {
        console.warn('Claude AI: Clé API Anthropic non configurée. Veuillez définir ANTHROPIC_API_KEY.');
        return false;
    }
    if (!apiKey.startsWith('sk-ant-')) {
        console.warn('Claude AI: Format de clé API invalide.');
        return false;
    }
    return true;
}
