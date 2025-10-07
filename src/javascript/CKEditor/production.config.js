/**
 * Configuration de production pour CKEditor 5 avec Claude AI
 */

// Configuration pour l'environnement de production
export const productionConfig = {
    // Mode production actif
    isProduction: true,

    // Configuration de la licence CKEditor
    license: {
        type: 'production',
        optimized: true,
        message: 'CKEditor 5 Production Mode avec licence de production'
    },

    // Configuration pour l'optimisation
    optimization: {
        enabled: true,
        minifyCode: true,
        removeDebugLogs: true,
        optimizeBundle: true
    },

    // Configuration de performance
    performance: {
        lazyLoading: true,
        caching: true,
        bundleOptimization: true
    },

    // Configuration Claude AI pour la production
    claudeAI: {
        productionMode: true,
        debugMode: false,
        showApiCalls: false,
        optimizeRequests: true,
        rateLimitHandling: true
    }
};

/**
 * Configuration spécifique pour la production
 */
export function configureProductionMode() {
    if (typeof window !== 'undefined' && !DEVELOPMENT_MODE) {
        // Optimisations de production
        console.info('🚀 CKEditor 5 Production Mode activé');
        console.info('🤖 Plugin Claude AI en mode production');

        if (ANTHROPIC_API_KEY) {
            console.info('✅ Configuration de production prête');
        } else {
            console.warn('⚠️ Clé API Anthropic manquante');
        }
    }
}

/**
 * Initialiser la configuration de production au chargement
 */
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', configureProductionMode);
}
