import { Plugin } from 'ckeditor5';
import ClaudeAICommandPlugin from './ClaudeAICommand';
import ClaudeAIUI from './ClaudeAIUI';
import './ClaudeAI.css';

export default class ClaudeAI extends Plugin {
    static get requires() {
        return [ClaudeAICommandPlugin, ClaudeAIUI];
    }

    static get pluginName() {
        return 'ClaudeAI';
    }
}
