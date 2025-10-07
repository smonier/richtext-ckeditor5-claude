import { Plugin, Command } from 'ckeditor5';
import Anthropic from '@anthropic-ai/sdk';
import { getClaudeAIConfig, validateApiKey } from './ClaudeAIConfig';

class ClaudeAICommand extends Command {
    constructor(editor) {
        super(editor);
        this.anthropic = null;
        this.config = getClaudeAIConfig();
        // Utiliser notre fonction de traduction personnalisée
        this.t = editor.claudeT || editor.t;
        this._initializeAnthropic();
    }

    _initializeAnthropic() {
        if (validateApiKey()) {
            const apiKey = ANTHROPIC_API_KEY || window.ANTHROPIC_API_KEY;
            this.anthropic = new Anthropic({
                apiKey: apiKey,
                dangerouslyAllowBrowser: true
            });
        }
    }

    execute(options = {}) {
        const { prompt, action = 'improve', customPrompt } = options;

        if (!this.anthropic) {
            this._showError(this.t('Anthropic API key not configured. Please set ANTHROPIC_API_KEY.'));
            return;
        }

        const editor = this.editor;
        const selectedText = this._getSelectedText();

        // Validation de sécurité
        if (selectedText && !this._isTextSafe(selectedText)) {
            this._showError('Le texte sélectionné contient des informations sensibles');
            return;
        }

        if (!selectedText && !customPrompt && action !== 'custom') {
            this._showError(this.t('Please select some text to use Claude AI.'));
            return;
        }

        this._processWithClaude(selectedText, customPrompt || prompt, action);
    }

    refresh() {
        const editor = this.editor;
        const selection = editor.model.document.selection;

        // La commande est activée si du texte est sélectionné ou si l'API est configurée
        this.isEnabled = this.anthropic !== null;
    }

    _isTextSafe(text) {
        const { excludePatterns } = this.config.security;
        return !excludePatterns.some(pattern => pattern.test(text));
    }

    _getSelectedText() {
        const editor = this.editor;
        const selection = editor.model.document.selection;

        if (selection.isCollapsed) {
            return '';
        }

        let text = '';
        for (const range of selection.getRanges()) {
            for (const item of range.getItems()) {
                if (item.is('$text') || item.is('$textProxy')) {
                    text += item.data;
                } else if (item.is('element') && item.name === 'paragraph') {
                    text += '\n';
                }
            }
        }
        return text.trim();
    }

    async _processWithClaude(selectedText, customPrompt, action) {
        const editor = this.editor;
        const { systemPrompts, defaultModel, maxTokens } = this.config;

        try {
            let systemPrompt = '';
            let userPrompt = '';

            if (action === 'custom') {
                systemPrompt = 'You are a helpful writing assistant. Follow the user\'s instructions for the given text. Return only the result without any explanations.';
                userPrompt = `Instruction: ${customPrompt}\n\nText: ${selectedText}`;
            } else {
                systemPrompt = systemPrompts[action] || systemPrompts.improve;
                userPrompt = selectedText;
            }

            this._showLoadingState();

            const response = await this.anthropic.messages.create({
                model: defaultModel,
                max_tokens: maxTokens,
                system: systemPrompt,
                messages: [
                    {
                        role: 'user',
                        content: userPrompt
                    }
                ]
            });

            const generatedText = response.content[0].text;

            editor.model.change(writer => {
                const selection = editor.model.document.selection;
                if (!selection.isCollapsed) {
                    writer.remove(selection.getFirstRange());
                }
                writer.insertText(generatedText, selection.getFirstPosition());
            });

            this._hideLoadingState();
            this._showSuccess(`${this.t('Processing with Claude AI...')} ${this.t('Complete')}`);

        } catch (error) {
            console.error('Erreur lors de l\'appel à Claude AI:', error);
            this._hideLoadingState();
            this._showError(`Erreur: ${error.message}`);
        }
    }

    _showSuccess(message) {
        if (this.config.ui.showStatusNotifications) {
            // TODO: Implémenter une notification de succès appropriée
            console.log('Claude AI Success:', message);
        }
    }

    _showLoadingState() {
        // Ajouter une classe CSS pour indiquer le chargement
        const editor = this.editor;
        editor.ui.view.element.classList.add('ck-claude-ai-loading');

        // Afficher le message de chargement
        console.log(this.t('Processing with Claude AI...'));
    }

    _hideLoadingState() {
        const editor = this.editor;
        editor.ui.view.element.classList.remove('ck-claude-ai-loading');
    }

    _showError(message) {
        // Afficher une notification d'erreur
        console.error('Claude AI Error:', message);

        // TODO: Implémenter une notification d'erreur appropriée
        if (this.config.ui.showStatusNotifications) {
            alert(message);
        }
    }
}

export default class ClaudeAICommandPlugin extends Plugin {
    static get pluginName() {
        return 'ClaudeAICommand';
    }

    init() {
        const editor = this.editor;

        // Enregistrer la commande Claude AI
        editor.commands.add('claudeAI', new ClaudeAICommand(editor));
    }
}
