# Convert text style documentation

## Global Variables
### `typeStyle`
```javascript
let typeStyle = 0;
```

**Purpose:** Tracks the current conversion style in the cycle

**Type:** number (0-3)

**Values:**

- **0:** camelCase

- **1:** PascalCase

- **2:** snake_case

- **3:** kebab-case

**Behavior:** Increments with each conversion and wraps around using modulo `4`

## Functions

### `changeStyle(text)`

**Primary Function:** Converts input text to the next style in the rotation cycle

**Parameters:**

`text` (string): The text to convert (e.g., "my variable name")

**Returns:**

`string`: The converted text based on current typeStyle

**Internal logic**

1. Increments the style counter

2. Wraps from 3 back to 0 using modulo operator

    `Style 0:` **camelCase** Conversion:

    ``` javascript
    // Example: "my variable name" → "myVariableName"
    if (typeStyle == 0) { // camelCase
            return text
            // Make all lowercase first
            .toLowerCase()
            // Capitalize first letter after non-alphanumeric chars
            .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
            // Ensure first character is lowercase
            .replace(/^[A-Z]/, first => first.toLowerCase());
        }
    ```

    `Style 1:` **PascalCase** Conversion:

    ```javascript
    // Example: "my variable name" → "MyVariableName"
    if (typeStyle == 1) { // PascalCase
		return text
        // Split on spaces, underscores, hyphens, OR before capital letters
        .split(/[\s_\-]+|(?=[A-Z])/)
        // Remove empty strings
        .filter(word => word.length > 0)
        // Capitalize first letter, lowercase rest
        .map(word => 
            word.charAt(0).toUpperCase() + 
            word.slice(1).toLowerCase()
        )
        // Combine without separators
        .join('');
	}
    ```

    `Style 2:` **snake_case** Conversion:

    ```javascript
    // Example: "myVariableName" → "my_variable_name"
    if (typeStyle == 2) { // snake_case
		return text
        // Replace spaces with underscores
        .replace(/\s+/g, '_')
        // Insert underscore between lowercase-UPPERCASE transitions
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        // Replace any remaining non-alphanumeric/underscore with underscore
        .replace(/[^a-zA-Z0-9_]+/g, '_')
        // Convert entire string to lowercase
        .toLowerCase();
	}
    ```

    `Style 3:` **kebab-case** Conversion:

    ```javascript
    // Example: "myVariableName" → "my-variable-name"
    if (typeStyle == 3) { // kebab-case
		return text
        // Replace spaces with hyphens
        .replace(/\s+/g, '-')
        // Insert hyphen between lowercase-UPPERCASE transitions
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        // Replace any remaining non-alphanumeric/hyphen with hyphen
        .replace(/[^a-zA-Z0-9-]+/g, '-')
        // Convert entire string to lowercase
        .toLowerCase();
	}
    ```

### `activate(context)`

**Primary Function:** Extension entry point - registers the command with VS Code

**Parameters:**
context (vscode.ExtensionContext): VS Code's extension context for managing lifecycle

**Internal logic:**

- **Command Registration**
    ```javascript
    vscode.commands.registerCommand('text-case-converter.convertStyle', ( => { ... })
    ```
    - Registers command with ID '`text-case-converter.convertStyle'`
    - This ID must match the `package.json` configuration
        ```javascript
        "contributes": {
            "commands": [
                {
                "command": "text-case-converter.convertStyle",
                "title": "conver in different style"
            }
        ],
        "keybindings": [
            {
                "command": "text-case-converter.convertStyle",
                "key": "ctrl+M",
                "when": "editorTextFocus"
            }
        ]
        },
        ```

- **Editor Validation:**

    ```javascript
    const editer = vscode.window.activeTextEditor;
		if (!editer) {
			vscode.window.showWarningMessage('No active editor!');
			return;
		}
    ```

    - Checks if any text editor is currently active
    - Shows warning if no editor is open

- **Selection Validation**

    ```javascript
    const selection = editor.selection;
    if (selection.isEmpty) {
        vscode.window.showWarningMessage('No active selection!');
        return;
    }
    ```

    - Checks if user has selected any text
    - Shows warning if no text is selected


- **Text Processing**

    ```javascript
    const text = editor.document.getText(selection);  // Get selected text
    const convertedText = changeStyle(text);  // Convert using changeStyle()
    ```

- **Text Replacement**

    ```javascript
    editor.edit(editBuilder => {
        editBuilder.replace(selection, convertedText);
    });
    ```

    - Uses VS Code's edit API to replace the selection
    - This preserves undo/redo history

- **Cleanup Registration**

    ```javascript
    context.subscriptions.push(convertStyleCommand);
    ```

    - Adds command to context subscriptions
    - Ensures proper disposal when extension deactivates

### `deactivate()`

**Primary Function:** Extension cleanup handler


## Module Exports

```javascript
module.exports = {
    activate,    // Required by VS Code - entry point
    deactivate   // Optional cleanup function
}
```
`VS Code Requirement:` Must export `activate` and optionally `deactivate` functions