let vscode = require("vscode");

function activate(context) {
  // Run when extension activates
  openPanel(context);

  // Also register the command so it can be triggered manually if needed
  const disposable = vscode.commands.registerCommand('vueflowwebview.openWebview', () => {
    openPanel(context);
  });

  context.subscriptions.push(disposable);
}

function openPanel(context) {
  const panel = vscode.window.createWebviewPanel(
    'vueflowwebview',
    'VueFlow Webview',
    vscode.ViewColumn.One,
    {
      enableScripts: true,
    }
  );

  const onDiskPath = vscode.Uri.joinPath(context.extensionUri, 'media', 'bundle.js');
  const onDiskStylePath = vscode.Uri.joinPath(context.extensionUri, 'media', 'bundle.css');

  // webview uris
  const bundleUri = panel.webview.asWebviewUri(onDiskPath)
  const styleUri = panel.webview.asWebviewUri(onDiskStylePath)

  panel.webview.html = getHtml(panel.webview, bundleUri, styleUri);
}

function getHtml(webview, script, style) {
  const nonce = getNonce()

  return `<!DOCTYPE html>
  <html lang="${vscode.env.language}">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="Content-Security-Policy"
        content="default-src 'none';
        style-src ${webview.cspSource};
        script-src ${webview.cspSource} 'nonce-${nonce}';"
      >
      <link rel="stylesheet" href="${style}">
    </head>
    <body>
      <div id="app"></div>
      <script nonce="${nonce}" src="${script}"></script>
    </body>
  </html>`;
}

function getNonce() {
	let text = '';
	const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	for (let i = 0; i < 32; i++) {
		text += possible.charAt(Math.floor(Math.random() * possible.length));
	}
	return text;
}

module.exports = { activate }
