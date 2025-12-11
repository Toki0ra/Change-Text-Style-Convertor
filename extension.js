const vscode = require('vscode');

// Global variable to track the current conversion style
let typeStyle = 0;
/**
 * Converts text between four naming conventions in a cycle (0→1→2→3→0...)
 * Styles: camelCase, PascalCase, snake_case, kebab-case
 * @param {string} text - Input text to convert
 * @returns {string} - Text in the new naming convention
 */

function changeStyle(text) {
	typeStyle = (typeStyle + 1)	% 4;
	if (typeStyle == 0) { // camelCase
		return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
        .replace(/^[A-Z]/, first => first.toLowerCase());
	}
	if (typeStyle == 1) { // PascalCase
		return text
        .split(/[\s_\-]+|(?=[A-Z])/)
        .filter(word => word.length > 0)
        .map(word => 
            word.charAt(0).toUpperCase() + 
            word.slice(1).toLowerCase()
        )
        .join('');
	}
	if (typeStyle == 2) { // snake_case
		return text
        .replace(/\s+/g, '_')
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .replace(/[^a-zA-Z0-9_]+/g, '_')
        .toLowerCase();
	}
	if (typeStyle == 3) { // kebab-case
		return text
        .replace(/\s+/g, '-')
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[^a-zA-Z0-9-]+/g, '-')
        .toLowerCase();
	}
}

/**
 * Extension activation - registers the convertStyle command
 * @param {vscode.ExtensionContext} context - VS Code extension context
 */

function activate(context) {
	const convertStyleCommand = vscode.commands.registerCommand('text-case-converter.convertStyle', () => {
		const editer = vscode.window.activeTextEditor;

		if (!editer) {
			vscode.window.showWarningMessage('No active editor!');
			return;
		}

		const selection = editer.selection;
		if (selection.isEmpty) {
			vscode.window.showWarningMessage('No active selection!');
			return;
		}
		const text = editer.document.getText(selection);
		const convertedText = changeStyle(text);
		
		editer.edit(editBuilder => {
			editBuilder.replace(selection, convertedText);
		});
		
	}
	);
	context.subscriptions.push(convertStyleCommand);
}

/**
 * Extension deactivation (empty function since cleanup happens automatically)
 */
function deactivate() {}

module.exports = {
	activate,
	deactivate
}
