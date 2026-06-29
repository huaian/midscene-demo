import { test as base, expect } from '@playwright/test';
import { PlaywrightAiFixture } from '@midscene/web/playwright';
import type { PlayWrightAiFixtureType } from '@midscene/web/playwright';
import { TEST_CONTENT } from './helpers/test-data';

/**
 * Midscene Demo - AI-Powered E2E Testing for Tauri Rich Text Editor
 *
 * This test suite demonstrates how Midscene uses AI to:
 * 1. Locate elements by natural language description (no CSS selectors needed!)
 * 2. Perform actions like typing, clicking, and verifying
 * 3. Assert conditions using human-readable descriptions
 *
 * Before running:
 *   1. cd tauri-rich-text && npm install && npm run dev
 *   2. cd midscene-demo && npm install
 *   3. npm test
 */

const BASE_URL = 'http://localhost:1420';

// Extend the test fixture with Midscene AI capabilities
const aiTest = base.extend<PlayWrightAiFixtureType>(
  PlaywrightAiFixture({
    waitForNetworkIdleTimeout: 3000,
  }),
);

aiTest.describe('Midscene AI Testing - Tauri Rich Text Editor', () => {
  aiTest.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    // Wait for the app to fully load
    await page.waitForLoadState('networkidle');
    // Verify the app loaded correctly
    await expect(page.locator('text=Midscene Tauri Editor')).toBeVisible();
  });

  // ============================================================
  // 1. BASIC TEXT EDITING - AI locates elements by description
  // ============================================================
  aiTest.describe('Basic Text Editing with AI Actions', () => {
    aiTest('should type content in the editor using AI action', async ({
      ai,
      aiAction,
      aiAssert,
      page,
    }) => {
      // Midscene AI understands "the editor" refers to the TipTap editor area
      await aiAction('click on the text editor area');
      await aiAction('type "Hello from Midscene AI Testing!" in the editor');

      // AI assertion: check if the text appears
      await aiAssert('the editor contains the text "Hello from Midscene AI Testing"');
    });

    aiTest('should type a full document with AI actions', async ({
      ai,
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction(`type "${TEST_CONTENT.paragraph}" in the editor`);

      // Verify the content
      await aiAssert(
        'the editor contains text about Midscene automated testing',
      );
    });
  });

  // ============================================================
  // 2. TEXT FORMATTING - AI applies formatting via toolbar
  // ============================================================
  aiTest.describe('Text Formatting with AI Toolbar Actions', () => {
    aiTest('should apply bold formatting', async ({
      aiAction,
      aiAssert,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction('type "This is important text" in the editor');

      // Select the word "important"
      await aiAction('select the word "important" in the editor');

      // Click Bold button - Midscene finds it by its visual appearance
      await aiAction('click the Bold button in the toolbar');

      // Verify bold was applied
      await aiAssert('the word "important" is displayed in bold');
    });

    aiTest('should apply heading formatting', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction(
        `type "${TEST_CONTENT.heading1}" in the editor`,
      );
      // Triple-click to select the entire line (more reliable than selecting by text)
      await aiAction(
        `triple click on the text "${TEST_CONTENT.heading1}" in the editor to select the entire line`,
      );

      // Click Heading 1 button
      await aiAction('click the H1 button in the toolbar');

      // Verify heading was applied
      await aiAssert(
        `the text "${TEST_CONTENT.heading1}" is displayed as a heading with large font size`,
      );
    });

    aiTest('should apply multiple formatting styles', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');

      // Type the word "Bold" first
      await aiAction('type "Bold " in the editor');

      // Select "Bold" and apply bold
      await aiAction('select the word "Bold" in the editor by double clicking it');
      await aiAction('click the Bold button in the toolbar');
      await page.waitForTimeout(300);

      // Click after "Bold " to deselect, then type "and Italic"
      await aiAction('click at the end of the editor content');
      await aiAction('type "and Italic" in the editor');

      // Select "Italic" and apply italic
      await aiAction('select the word "Italic" in the editor by double clicking it');
      await aiAction('click the Italic button in the toolbar');
      await page.waitForTimeout(300);

      // Verify: "Bold" should be bold, "Italic" should be italic
      await aiAssert(
        'the word "Bold" appears in bold and the word "Italic" appears in italic in the editor',
      );
    });
  });

  // ============================================================
  // 3. LISTS - AI creates and verifies lists
  // ============================================================
  aiTest.describe('List Creation with AI', () => {
    aiTest('should create a bullet list', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');

      // Type first item
      await aiAction(
        `type "${TEST_CONTENT.listItem1}" in the editor`,
      );

      // Apply bullet list format to the current line
      await aiAction('click the bullet list button in the toolbar');
      await page.waitForTimeout(300);

      // Press Enter to create a new bullet item
      await aiAction('press Enter in the editor');
      await page.waitForTimeout(200);

      // Type second item
      await aiAction(
        `type "${TEST_CONTENT.listItem2}" in the editor`,
      );
      await aiAction('press Enter in the editor');
      await page.waitForTimeout(200);

      // Type third item
      await aiAction(
        `type "${TEST_CONTENT.listItem3}" in the editor`,
      );

      // Verify bulleted list exists with bullet points
      await aiAssert('the editor shows a bulleted list with bullet markers before each item');
    });
  });

  // ============================================================
  // 4. CODE BLOCKS - AI inserts and verifies code
  // ============================================================
  aiTest.describe('Code Block Handling', () => {
    aiTest('should insert a code block', async ({
      aiAction,
      aiAssert,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction(
        `type "${TEST_CONTENT.codeSnippet}" in the editor`,
      );

      // Select the code text and apply code block formatting
      await aiAction(
        `select the text "${TEST_CONTENT.codeSnippet}" in the editor`,
      );
      await aiAction('click the Code Block button in the toolbar');

      // Verify code block formatting
      await aiAssert('the selected text is displayed as a code block');
    });
  });

  // ============================================================
  // 5. DOCUMENT TITLE - AI interacts with the title input
  // ============================================================
  aiTest.describe('Document Title Management', () => {
    aiTest('should change document title using AI', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      // AI locates the title input field
      await aiAction(
        `change the document title to "${TEST_CONTENT.title}"`,
      );

      // AI verifies the title changed
      await aiAssert(
        `the document title input contains "${TEST_CONTENT.title}"`,
      );
    });

    aiTest('should show unsaved indicator when title changes', async ({
      aiAction,
      aiAssert,
    }) => {
      await aiAction(
        `change the document title to "Modified Title"`,
      );

      // Verify unsaved badge appears
      await aiAssert(
        'an "Unsaved" indicator badge is visible near the title',
      );
    });
  });

  // ============================================================
  // 6. SAVE & EXPORT - AI tests document operations
  // ============================================================
  aiTest.describe('Document Save and Export', () => {
    aiTest('should save document', async ({
      aiAction,
      aiAssert,
    }) => {
      // First make a change so save is needed
      await aiAction('click on the text editor area');
      await aiAction('type "Content to save" in the editor');

      // Click save button
      await aiAction('click the Save button');

      // Verify save confirmation
      await aiAssert(
        'a success notification appears saying the document was saved',
      );
    });

    aiTest('should export as HTML', async ({
      aiAction,
      aiAssert,
    }) => {
      // Add some content first
      await aiAction('click on the text editor area');
      await aiAction('type "Export test content" in the editor');

      // Click export HTML button
      await aiAction('click the Export HTML button');

      // Verify export notification
      await aiAssert(
        'a notification appears saying "Exported as HTML"',
      );
    });
  });

  // ============================================================
  // 7. LINKS & IMAGES - AI inserts media elements
  // ============================================================
  aiTest.describe('Media Elements', () => {
    aiTest('should insert a link via dialog', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction(`type "${TEST_CONTENT.linkText}" in the editor`);

      // Select the link text
      await aiAction(`select the text "${TEST_CONTENT.linkText}" in the editor`);

      // Set up dialog handler BEFORE clicking the link button
      // The "Add Link" button triggers a native window.prompt() dialog
      page.once('dialog', async (dialog) => {
        await dialog.accept(TEST_CONTENT.linkUrl);
      });

      // Click the Link button in toolbar to trigger the prompt dialog
      await aiAction('click the "🔗 Link" button in the toolbar');

      // Wait for dialog to be handled and link to be applied
      await page.waitForTimeout(1000);

      // Verify link was created - check for link styling (underline, color)
      await aiAssert(
        `the text "${TEST_CONTENT.linkText}" appears as a link with underline or blue color`,
      );
    });
  });

  // ============================================================
  // 8. TABLES - AI creates and verifies tables
  // ============================================================
  aiTest.describe('Table Operations', () => {
    aiTest('should insert a table', async ({
      aiAction,
      aiAssert,
    }) => {
      await aiAction('click on the text editor area');

      // Click add table button
      await aiAction('click the Table button in the toolbar');

      // Verify table was created
      await aiAssert('a table with 3 rows and 3 columns is visible in the editor');
    });
  });

  // ============================================================
  // 9. CONTENT VERIFICATION - AI queries and asserts content
  // ============================================================
  aiTest.describe('Content Verification with AI Queries', () => {
    aiTest('should verify HTML and text preview panels', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction('type "Preview test content" in the editor');

      // Scroll down so the preview panels are visible in the viewport
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);

      // Verify HTML preview panel shows content
      await aiAssert(
        'the HTML preview section shows the text "Preview test content"',
      );

      // Verify plain text preview panel shows content
      await aiAssert(
        'the Text preview section shows the text "Preview test content"',
      );
    });

    aiTest('should query content using AI', async ({
      aiAction,
      aiQuery,
    }) => {
      await aiAction('click on the text editor area');
      await aiAction('type "AI can read this content" in the editor');

      // Use aiQuery to extract information from the page
      const editorContent = await aiQuery(
        'what text is currently in the rich text editor?',
      );

      console.log('AI Query Result:', editorContent);
      expect(editorContent).toBeTruthy();
      expect(String(editorContent)).toContain('AI can read');
    });
  });

  // ============================================================
  // 10. COMPLEX WORKFLOW - End-to-end document creation
  // ============================================================
  aiTest.describe('End-to-End Document Workflow', () => {
    aiTest('should create a complete formatted document', async ({
      aiAction,
      aiAssert,
      page,
    }) => {
      // Step 1: Set title
      await aiAction(
        `change the document title to "Midscene E2E Test Report"`,
      );

      // Step 2: Type heading and paragraph
      await aiAction('click on the text editor area');
      await aiAction(
        'type "Test Results Summary" in the editor',
      );
      await page.waitForTimeout(200);

      // Select heading and apply H1
      await aiAction(
        'triple click on the text "Test Results Summary" to select it',
      );
      await aiAction('click the H1 button in the toolbar');
      await page.waitForTimeout(200);

      // Press Enter and type paragraph
      await aiAction('press Enter twice in the editor');
      await aiAction(
        'type "All automated tests passed successfully." in the editor',
      );
      await aiAction('press Enter twice in the editor');

      // Step 3: Create a bullet list
      await aiAction(
        'type "Test coverage: 95%" in the editor',
      );
      await aiAction('click the bullet list button in the toolbar');
      await page.waitForTimeout(300);
      await aiAction('press Enter in the editor');
      await page.waitForTimeout(200);
      await aiAction(
        'type "Performance: Excellent" in the editor',
      );
      await aiAction('press Enter in the editor');
      await page.waitForTimeout(200);
      await aiAction(
        'type "Bug count: 0 critical" in the editor',
      );

      // Step 4: Verify the complete document
      await aiAssert(
        'the document title is "Midscene E2E Test Report"',
      );
      await aiAssert(
        'the editor contains a large heading "Test Results Summary" and a bulleted list with test metrics',
      );

      // Step 5: Save
      await aiAction('click the Save button');
      await aiAssert(
        'a success notification appears',
      );

      console.log('✅ Complete E2E workflow test passed!');
    });
  });
});
