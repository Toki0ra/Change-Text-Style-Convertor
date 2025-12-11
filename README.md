# Text Case Converter

A lightweight VS Code extension for quickly converting text between different naming conventions. Perfect for developers working with multiple code styles.

## Features

- **One-Key Conversion**: Press `Ctrl+M` to convert selected text

- **Multiple Case Styles:**

    - camelCase (like helloWorld)

    - PascalCase (like HelloWorld)

    - snake_case (like hello_world)

    - kebab-case (like hello-world)

- **Simple Interface: No configuration needed**

## Usage
1. Select text in any editor

2. Press `Ctrl+M` to convert to the next case style

3. Continue pressing `Ctrl+M` to cycle through all available styles

- #### Example:
    ```
    Original:      "hello world example"
    1st press:     "helloWorldExample"     (camelCase)
    2nd press:     "HelloWorldExample"     (PascalCase)
    3rd press:     "hello_world_example"   (snake_case)
    4th press:     "hello-world-example"   (kebab-case)
    5th press:     "helloWorldExample"     (back to camelCase)
    ```

## Extension Settings

This extension does not add any settings. It works out of the box with default keybinding.

## Known Issues

- Only works with Latin alphabet characters

- Special characters may be removed during conversion

## Release Notes

Users appreciate release notes as you update your extension.

### 1.0.0

Initial release with four case conversion styles and single-key cycling.

## License
MIT License - see LICENSE file for details.

## Author
Rasulova Maryam Magomedaminovna (M3103)

**Enjoy faster case conversion!**
