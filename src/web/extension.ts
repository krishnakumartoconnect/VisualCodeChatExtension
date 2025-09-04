import * as vscode from 'vscode';
import { getWebviewContent } from '../../webviewhtml';
import axios from 'axios';

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('krishnachat-assistant.start', () => {
      const panel = vscode.window.createWebviewPanel(
        'KrishnachatAssistant',
        '🧠 Krishna Chat Assistant',
        vscode.ViewColumn.Beside,
        {
          enableScripts: true
        }
      );

      panel.webview.html = getWebviewContent();

      panel.webview.onDidReceiveMessage(async (message) => {
        if (message.command === 'ask') {
          const prompt = message.text;
          try {
            const res = await axios.post('http://localhost:11434/api/generate', {
              model: 'codellama',
              prompt: prompt,
              stream: false
            });

            const response = res.data.response || '[No response]';
            panel.webview.postMessage({ type: 'response', text: response });
          } catch (err: any) {
            panel.webview.postMessage({ type: 'response', text: '❌ Error: ' + err.message });
          }
        }
      });
    })
  );
}
