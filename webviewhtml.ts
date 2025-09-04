export function getWebviewContent(): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Krishna Chat Assistant</title>
  <style>
    body {
      font-family: sans-serif;
      margin: 1rem;
      background: #1e1e1e;
      color: white;
    }
    textarea {
      width: 100%;
      height: 80px;
      background: #333;
      color: #eee;
      border: none;
      padding: 0.5rem;
      font-family: monospace;
    }
    pre {
      background: #2d2d2d;
      padding: 1em;
      overflow-x: auto;
      border-radius: 5px;
      margin-top: 0.5em;
    }
    .message {
      margin: 1rem 0;
    }
  </style>
</head>
<body>
  <h2>💬 Chat Assistant</h2>
  <div id="chat"></div>
  <textarea id="prompt" placeholder="Ask something..."></textarea>
  <button onclick="send()">Send</button>

  <script>
    const chatDiv = document.getElementById('chat');
    const vscode = acquireVsCodeApi();

    function send() {
      const prompt = document.getElementById('prompt').value;
      if (!prompt) return;

      appendMessage(prompt, 'user');
      vscode.postMessage({ type: 'prompt', value: prompt });
      document.getElementById('prompt').value = '';
    }

    function appendMessage(text, role) {
      const msgDiv = document.createElement('div');
      msgDiv.className = 'message';

      if (role === 'assistant') {
        const codeMatch = text.match(/\\\`{3}[a-z]*\\n([\\s\\S]*?)\\n\\\`{3}/);
        if (codeMatch) {
          const codeContent = codeMatch[1];
          msgDiv.innerHTML = '<pre>' + codeContent + '</pre>';
        } else {
          msgDiv.textContent = text;
        }
      } else {
        msgDiv.textContent = 'You: ' + text;
      }

      chatDiv.appendChild(msgDiv);
      chatDiv.scrollTop = chatDiv.scrollHeight;
    }

    window.addEventListener('message', (event) => {
      const msg = event.data;
      if (msg.type === 'response') {
        appendMessage(msg.value, 'assistant');
      }
    });
  </script>
</body>
</html>
  `;
}
