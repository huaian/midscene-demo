# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rich-text-editor.spec.ts >> Midscene AI Testing - Tauri Rich Text Editor >> Content Verification with AI Queries >> should verify HTML and text preview panels
- Location: tests/rich-text-editor.spec.ts:336:5

# Error details

```
Error: Assertion failed: the "HTML Output" section in the preview area shows the text "Preview test content"
Reason: The screenshot shows a rich text editor with a preview area that displays the text 'Preview test content'. However, there is no visible 'HTML Output' section in the preview area. The text 'Preview test content' appears to be in a markdown or plain text preview, not an HTML output section. Therefore, the assertion is falsy.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - heading "📝 Midscene Tauri Editor" [level=1] [ref=e7]
        - generic [ref=e8]: "|"
        - textbox "Document title" [ref=e9]: Untitled Document
        - generic [ref=e10]: Unsaved
      - generic [ref=e11]:
        - generic [ref=e12] [cursor=pointer]:
          - checkbox "Toggle auto-save" [checked] [ref=e13]
          - text: Auto-save
        - button "New document" [ref=e14] [cursor=pointer]: New
        - button "Save document" [ref=e15] [cursor=pointer]: 💾 Save
        - button "Export as HTML" [ref=e16] [cursor=pointer]: Export HTML
        - button "Export as Markdown" [ref=e17] [cursor=pointer]: Export MD
  - main [ref=e18]:
    - complementary [ref=e19]:
      - heading "🔬 Midscene Automated Testing Demo" [level=2] [ref=e20]
      - paragraph [ref=e21]: This is a Tauri-powered rich text editor built for Midscene E2E testing demonstration. Midscene can use AI to locate elements by natural language description and perform automated testing. Try editing text, formatting, adding links, images, and tables!
      - generic [ref=e23]: "Editor features: Bold, Italic, Underline, Headings, Lists, Tables, Links, Images, Code blocks, Task lists"
    - generic [ref=e24]:
      - toolbar "Text formatting" [ref=e25]:
        - generic [ref=e26]:
          - button "Bold" [ref=e27] [cursor=pointer]:
            - strong [ref=e28]: B
          - button "Italic" [ref=e29] [cursor=pointer]:
            - emphasis [ref=e30]: I
          - button "Underline" [ref=e31] [cursor=pointer]: U
          - button "Strikethrough" [ref=e32] [cursor=pointer]: S
          - button "Highlight" [ref=e33] [cursor=pointer]: H
          - button "Inline Code" [ref=e34] [cursor=pointer]: </>
        - generic [ref=e35]:
          - button "Heading 1" [ref=e36] [cursor=pointer]: H1
          - button "Heading 2" [ref=e37] [cursor=pointer]: H2
          - button "Heading 3" [ref=e38] [cursor=pointer]: H3
        - generic [ref=e39]:
          - button "Bullet List" [ref=e40] [cursor=pointer]: • List
          - button "Ordered List" [ref=e41] [cursor=pointer]: 1. List
          - button "Task List" [ref=e42] [cursor=pointer]: ☑ Task
          - button "Blockquote" [ref=e43] [cursor=pointer]: ❝
          - button "Code Block" [ref=e44] [cursor=pointer]: "{ }"
        - generic [ref=e45]:
          - button "Align Left" [ref=e46] [cursor=pointer]: ⬅
          - button "Align Center" [ref=e47] [cursor=pointer]: ⬌
          - button "Align Right" [ref=e48] [cursor=pointer]: ➡
        - generic [ref=e49]:
          - button "Add Link" [ref=e50] [cursor=pointer]: 🔗 Link
          - button "Add Image" [ref=e51] [cursor=pointer]: 🖼 Image
          - button "Add Table" [ref=e52] [cursor=pointer]: 📊 Table
        - generic [ref=e53]:
          - button "Undo" [ref=e54] [cursor=pointer]: ↩
          - button "Redo" [disabled] [ref=e55] [cursor=pointer]: ↪
      - paragraph [ref=e59]: Preview test content
      - generic [ref=e60]:
        - generic [ref=e61]: 3 words
        - generic [ref=e62]: 20 characters
    - generic [ref=e63]:
      - generic "HTML preview" [ref=e64]:
        - heading "📄 HTML Output" [level=3] [ref=e65]
        - generic [ref=e66]: <p>Preview test content</p>
      - generic "Text preview" [ref=e67]:
        - heading "📝 Plain Text Output" [level=3] [ref=e68]
        - generic [ref=e69]: Preview test content
    - complementary "Test instructions" [ref=e70]:
      - heading "🧪 Midscene Test Scenarios" [level=2] [ref=e71]
      - generic [ref=e72]:
        - generic [ref=e73]:
          - text: 1. Text Editing
          - list [ref=e74]:
            - listitem [ref=e75]: Type content in the editor
            - listitem [ref=e76]: Use toolbar to format text
            - listitem [ref=e77]: Verify HTML/text output
        - generic [ref=e78]:
          - text: 2. Document Management
          - list [ref=e79]:
            - listitem [ref=e80]: Change document title
            - listitem [ref=e81]: Save the document
            - listitem [ref=e82]: Export as HTML/Markdown
        - generic [ref=e83]:
          - text: 3. AI-Powered Testing
          - list [ref=e84]:
            - listitem [ref=e85]: Midscene locates elements by description
            - listitem [ref=e86]: Asserts content correctness
            - listitem [ref=e87]: Validates UI interactions
```