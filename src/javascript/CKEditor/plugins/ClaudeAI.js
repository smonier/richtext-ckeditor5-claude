import { Plugin } from 'ckeditor5';
import ClaudeAICommandPlugin from './ClaudeAICommand';
import ClaudeAIUI from './ClaudeAIUI';
import './ClaudeAI.css';
import CLAUDE_AI_TRANSLATIONS from './ClaudeAI.i18n';

export default class ClaudeAI extends Plugin {
    static get requires() {
        return [ClaudeAICommandPlugin, ClaudeAIUI];
    }

    static get pluginName() {
        return 'ClaudeAI';
    }

    static get isOfficialPlugin() {
        return false;
    }

    // Initialiser AVANT les autres plugins pour que claudeT soit disponible
    static get pluginName() {
        return 'ClaudeAI';
    }

    constructor(editor) {
        super(editor);

        // Créer la fonction de traduction immédiatement dans le constructeur
        const locale = editor.locale;
        const currentLanguage = locale.uiLanguage || locale.contentLanguage || locale.language || 'en';
        const normalizedLanguage = currentLanguage.split('-')[0].toLowerCase();

        console.log('Claude AI Plugin (Constructor): Current UI language detected:', currentLanguage);
        console.log('Claude AI Plugin (Constructor): Normalized language:', normalizedLanguage);

        this._createClaudeTranslationFunction(editor, normalizedLanguage);
    }

    init() {
        const editor = this.editor;
        const locale = editor.locale;

        // Utiliser la nouvelle propriété uiLanguage au lieu de language (déprécié)
        const currentLanguage = locale.uiLanguage || locale.contentLanguage || locale.language || 'en';
        const normalizedLanguage = currentLanguage.split('-')[0].toLowerCase();

        console.log('Claude AI Plugin (Init): Current UI language detected:', currentLanguage);

        // Test de notre fonction de traduction (devrait déjà être créée)
        setTimeout(() => {
            console.log('Claude AI Plugin (Init): Test Claude translation for "Improve text":', editor.claudeT('Improve text'));
            console.log('Claude AI Plugin (Init): Test Claude translation for "AI Assistance Via Claude":', editor.claudeT('AI Assistance Via Claude'));
        }, 100);
    }

    _createClaudeTranslationFunction(editor, language) {
        const translations = CLAUDE_AI_TRANSLATIONS[language] || CLAUDE_AI_TRANSLATIONS['en'];

        // Créer une fonction de traduction personnalisée pour Claude AI
        editor.claudeT = (key) => {
            const result = translations[key] || key;
            console.log(`Claude AI Translation: "${key}" -> "${result}"`);
            return result;
        };

        console.log('Claude AI Plugin: Translation function created for language:', language);
        console.log('Claude AI Plugin: Available translations:', Object.keys(translations).length);
        console.log('Claude AI Plugin: Sample translations check:', {
            'Improve text': translations['Improve text'],
            'Summarize': translations['Summarize'],
            'Custom prompt': translations['Custom prompt']
        });
    }
}
