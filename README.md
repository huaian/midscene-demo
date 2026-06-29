# Midscene Automated Testing Demo for Tauri Rich Text Editor

This project demonstrates how to use **Midscene** (AI-powered E2E testing) with **Playwright** to test a **Tauri + React + TipTap** rich text editor application.

## Architecture

```
midscene-demo/
├── tests/
│   ├── rich-text-editor.spec.ts    # Main test suite with Midscene AI actions
│   └── helpers/
│       └── test-data.ts           # Test data constants
├── playwright.config.ts           # Playwright configuration
├── package.json
└── tsconfig.json

tauri-rich-text/                   # The Tauri app being tested
├── src/
│   ├── components/
│   │   └── RichTextEditor.tsx     # TipTap rich text editor
│   ├── App.tsx                    # Main application
│   └── main.tsx
├── src-tauri/                     # Tauri Rust backend
└── ...
```

## Prerequisites

1. **Node.js** >= 18
2. **Rust** (for Tauri) - Install from https://rustup.rs
3. **Tauri CLI** - `cargo install tauri-cli`

## Quick Start

### 1. Start the Tauri App (Web Mode)

```bash
cd tauri-rich-text
npm install
npm run dev
# The app will be running at http://localhost:1420
```

### 2. Run Midscene Tests

In a new terminal:

```bash
cd midscene-demo
npm install
npx playwright install chromium

# Run tests
npm test

# Run with browser visible
npm run test:headed

# Run with Playwright UI
npm run test:ui
```

## What Midscene Tests Cover

### 1. Text Editing & Formatting
- AI-powered element location by natural language description
- Typing content via `aiAction('type "Hello World" in the editor')`
- Applying formatting (Bold, Italic, Headings, Lists)
- Verifying HTML and plain text output

### 2. Document Management
- Changing document title
- Saving documents
- Export functionality (HTML/Markdown)

### 3. AI-Powered Assertions
- `aiAssert('the title shows "Hello World"')`
- `aiAssert('the save button is visible')`
- Content verification with natural language

## Key Midscene Features Demonstrated

| Feature | Description | Example |
|---------|-------------|---------|
| `aiAction()` | Execute actions using natural language | `aiAction('click the Bold button')` |
| `aiQuery()` | Extract data from the page | `aiQuery('what is the document title?')` |
| `aiAssert()` | Assert conditions in natural language | `aiAssert('the editor contains bold text')` |
| `aiWaitFor()` | Wait for conditions | `aiWaitFor('the save button is enabled')` |

## How It Works

Midscene uses **multimodal AI models** to understand the visual layout of the page:

1. Takes a screenshot of the current page state
2. Sends it to the AI model along with your natural language instruction
3. The AI identifies the target element and its coordinates
4. Midscene performs the action (click, type, assert, etc.)

This means you can write tests that are:
- **Resilient to UI changes** - No fragile CSS selectors or XPaths
- **Human-readable** - Tests read like documentation
- **Self-healing** - AI adapts to minor layout changes

## Tauri Integration Note

For full Tauri desktop testing, you can use Playwright with the Tauri webview by:

1. Building the Tauri app in dev mode
2. Using Playwright's `electron` or `chromium` with the Tauri dev server URL
3. The tests in this demo connect to `http://localhost:1420` (Vite dev server)

For production Tauri app testing, consider using:
- Tauri's WebDriver support
- Playwright with `electron.launch()`
- Or running tests against the built web version first, then desktop


https://bailian.console.aliyun.com/cn-beijing?tab=model#/api-key