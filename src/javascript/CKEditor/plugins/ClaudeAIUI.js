import { Plugin, ButtonView, createDropdown } from 'ckeditor5';
import { getClaudeAIConfig } from './ClaudeAIConfig';

export default class ClaudeAIUI extends Plugin {
    static get pluginName() {
        return 'ClaudeAIUI';
    }

    init() {
        const editor = this.editor;

        // Attendre que la fonction claudeT soit disponible
        const waitForTranslation = () => {
            if (editor.claudeT) {
                console.log('ClaudeAIUI: claudeT function found, proceeding with initialization');
                const t = editor.claudeT;
                this.config = getClaudeAIConfig();
                this._createMainDropdown(editor, t);
            } else {
                console.log('ClaudeAIUI: claudeT function not found, retrying in 10ms');
                setTimeout(waitForTranslation, 10);
            }
        };

        waitForTranslation();
    }

    _createMainDropdown(editor, t) {
        editor.ui.componentFactory.add('claudeAI', locale => {
            const dropdownView = createDropdown(locale);

            // Configuration du bouton principal du dropdown
            dropdownView.buttonView.set({
                label: t('Claude AI'),
                icon: this._getAIIcon(),
                tooltip: t('AI Assistance Via Claude'),
                withText: false,
                class: 'ck-claude-ai-dropdown'
            });

            console.log('ClaudeAIUI: Creating dropdown with translations:');
            console.log('  - Button label:', t('Claude AI'));
            console.log('  - Button tooltip:', t('AI Assistance Via Claude'));

            // Actions disponibles avec clés de traduction
            const actions = [
                { key: 'improve', label: 'Improve text', tooltip: 'Improve the selected text with Claude AI' },
                { key: 'summarize', label: 'Summarize', tooltip: 'Create a summary of the selected text' },
                { key: 'translate', label: 'Translate to French', tooltip: 'Translate the selected text to French' },
                { key: 'grammar', label: 'Correct grammar', tooltip: 'Correct grammar and spelling' },
                { key: 'expand', label: 'Expand text', tooltip: 'Develop and enrich the text' },
                { key: 'custom', label: 'Custom prompt', tooltip: 'Use a custom prompt' }
            ];

            // Log des traductions pour les actions
            console.log('ClaudeAIUI: Dropdown actions with translations:');
            actions.forEach(action => {
                console.log(`  - ${action.key}: "${action.label}" -> "${t(action.label)}"`);
            });

            // Créer le contenu du dropdown manuellement
            dropdownView.on('change:isOpen', () => {
                if (dropdownView.isOpen) {
                    this._populateDropdown(dropdownView, actions, editor, t, locale);
                }
            });

            // Bind au statut de la commande
            const command = editor.commands.get('claudeAI');
            if (command) {
                dropdownView.bind('isEnabled').to(command, 'isEnabled');
            }

            return dropdownView;
        });
    }

    _populateDropdown(dropdownView, actions, editor, t, locale) {
        // Nettoyer le contenu existant
        if (dropdownView.panelView && dropdownView.panelView.children) {
            dropdownView.panelView.children.clear();
        }

        // Créer un container pour les boutons
        const listView = dropdownView.listView || this._createListView(dropdownView, locale);

        // Nettoyer la liste existante
        listView.items.clear();

        // Ajouter chaque action comme bouton
        actions.forEach(action => {
            const buttonView = new ButtonView(locale);

            const translatedLabel = t(action.label);
            const translatedTooltip = t(action.tooltip);

            console.log(`ClaudeAIUI: Creating button for ${action.key}: "${action.label}" -> "${translatedLabel}"`);

            buttonView.set({
                label: translatedLabel,
                tooltip: translatedTooltip,
                withText: true,
                class: 'ck-button ck-list-item-button'
            });

            // Gestionnaire d'événement pour ce bouton
            buttonView.on('execute', () => {
                const command = editor.commands.get('claudeAI');

                if (action.key === 'custom') {
                    this._showCustomPromptDialog(t);
                } else {
                    if (command) {
                        command.execute({ action: action.key });
                    }
                }

                dropdownView.isOpen = false;
            });

            listView.items.add(buttonView);
        });
    }

    _createListView(dropdownView, locale) {
        // Créer une vue liste simple avec une meilleure structure CSS
        const listView = {
            items: {
                _items: [],
                add: function(item) {
                    this._items.push(item);
                    this._updateDOM();
                },
                clear: function() {
                    this._items = [];
                    this._updateDOM();
                },
                _updateDOM: function() {
                    if (dropdownView.panelView && dropdownView.panelView.element) {
                        const container = dropdownView.panelView.element;

                        // Appliquer les classes CSS au panel
                        container.classList.add('ck-dropdown__panel');
                        container.style.cssText = `
                            min-width: 220px;
                            max-width: 300px;
                            max-height: 300px;
                            overflow-y: auto;
                            background: white;
                            border: 1px solid #c4c4c4;
                            border-radius: 4px;
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                            z-index: 9999;
                            position: absolute;
                            margin-top: 2px;
                            padding: 4px 0;
                        `;

                        // Nettoyer le contenu
                        container.innerHTML = '';

                        this._items.forEach((buttonView, index) => {
                            if (!buttonView.element) {
                                buttonView.render();
                            }

                            // Appliquer les styles CSS aux boutons
                            const buttonElement = buttonView.element;
                            buttonElement.classList.add('ck-list-item-button');
                            buttonElement.style.cssText = `
                                width: 100%;
                                display: block;
                                padding: 8px 12px;
                                margin: 0;
                                border: none;
                                background: white;
                                color: #333;
                                text-align: left;
                                cursor: pointer;
                                transition: background-color 0.2s ease;
                                border-radius: 0;
                                font-size: 13px;
                                line-height: 1.4;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                                ${index < this._items.length - 1 ? 'border-bottom: 1px solid #f0f0f0;' : ''}
                                ${index === this._items.length - 1 ? 'border-top: 2px solid #e0e0e0; margin-top: 4px; font-style: italic;' : ''}
                            `;

                            // Ajouter les event listeners pour hover
                            buttonElement.addEventListener('mouseenter', () => {
                                buttonElement.style.background = '#f0f0f0';
                                buttonElement.style.color = '#000';
                            });

                            buttonElement.addEventListener('mouseleave', () => {
                                buttonElement.style.background = 'white';
                                buttonElement.style.color = '#333';
                            });

                            container.appendChild(buttonElement);
                        });
                    }
                }
            }
        };

        dropdownView.listView = listView;
        return listView;
    }

    _showCustomPromptDialog(t) {
        const editor = this.editor;
        const selectedText = this._getSelectedText();

        const prompt = window.prompt(
            t('Custom prompt') + ':\n\n' +
            (selectedText ? `${t('Selected text')}: "${selectedText.substring(0, 100)}${selectedText.length > 100 ? '...' : ''}"` : t('No text selected')),
            ''
        );

        if (prompt) {
            const command = editor.commands.get('claudeAI');
            if (command) {
                command.execute({
                    action: 'custom',
                    customPrompt: prompt
                });
            }
        }
    }

    _getSelectedText() {
        const editor = this.editor;
        const selection = editor.model.document.selection;

        if (selection.isCollapsed) {
            return '';
        }

        let selectedText = '';
        for (const range of selection.getRanges()) {
            for (const item of range.getWalker()) {
                if (item.type === 'text') {
                    selectedText += item.item.data;
                }
            }
        }

        return selectedText.trim();
    }

    _getAIIcon() {
        return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="claudeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#FF6B35;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#F7931E;stop-opacity:1" />
                </linearGradient>
            </defs>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c2.8 0 5.34-1.15 7.16-3.01l-1.42-1.42C16.34 19.24 14.29 20 12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8c2.29 0 4.34.76 5.74 2.43l1.42-1.42C17.34 3.15 14.8 2 12 2z" fill="url(#claudeGradient)"/>
            <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76l-1.41-1.41C14.16 15.51 13.13 16 12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4c1.13 0 2.16.49 2.83 1.17l1.41-1.41C15.16 6.67 13.66 6 12 6z" fill="url(#claudeGradient)"/>
            <circle cx="12" cy="12" r="2" fill="#FF6B35"/>
        </svg>`;
    }
}
