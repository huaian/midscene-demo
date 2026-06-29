# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rich-text-editor.spec.ts >> Midscene AI Testing - Tauri Rich Text Editor >> Document Save and Export >> should export as HTML
- Location: tests/rich-text-editor.spec.ts:249:5

# Error details

```
Error: failed to call AI model service: 401 Incorrect API key provided. For details, see: https://help.aliyun.com/zh/model-studio/error-code#apikey-error. Trouble shooting: https://midscenejs.com/model-provider.html
Error: failed to call AI model service: 401 Incorrect API key provided. For details, see: https://help.aliyun.com/zh/model-studio/error-code#apikey-error. Trouble shooting: https://midscenejs.com/model-provider.html
    at call (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/core/src/ai-model/service-caller/index.ts:282:24)
    at processTicksAndRejections (node:internal/process/task_queues:95:5)
    at callToGetJSONObject (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/core/src/ai-model/service-caller/index.ts:390:20)
    at callAiFn (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/core/src/ai-model/common.ts:54:30)
    at plan (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/core/src/ai-model/llm-planning.ts:86:30)
    at Object.executor (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/web/src/common/tasks.ts:787:28)
    at Executor.flush (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/core/src/ai-model/action-executor.ts:140:25)
    at PageTaskExecutor.action (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/web/src/common/tasks.ts:1004:46)
    at PlaywrightAgent.aiAction (/Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/web/src/common/agent.ts:411:34)
    at /Users/cloud/develop/midscene/midscene-demo/node_modules/@midscene/web/src/playwright/ai-fixture.ts:122:28
    at TestStepInfoImpl._runStepBody (/Users/cloud/develop/midscene/midscene-demo/node_modules/playwright/lib/worker/workerProcessEntry.js:1336:14)
    at /Users/cloud/develop/midscene/midscene-demo/node_modules/playwright/lib/common/index.js:2434:20
    at raceAgainstDeadline (/Users/cloud/develop/midscene/midscene-demo/node_modules/playwright-core/lib/coreBundle.js:4410:10)
    at /Users/cloud/develop/midscene/midscene-demo/node_modules/playwright/lib/common/index.js:2432:19
    at _TestTypeImpl._step (/Users/cloud/develop/midscene/midscene-demo/node_modules/playwright/lib/common/index.js:2429:12)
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
      - generic [ref=e10]:
        - generic [ref=e11] [cursor=pointer]:
          - checkbox "Toggle auto-save" [checked] [ref=e12]
          - text: Auto-save
        - button "New document" [ref=e13] [cursor=pointer]: New
        - button "Save document" [disabled] [ref=e14]: 💾 Save
        - button "Export as HTML" [ref=e15] [cursor=pointer]: Export HTML
        - button "Export as Markdown" [ref=e16] [cursor=pointer]: Export MD
  - main [ref=e17]:
    - complementary [ref=e18]:
      - heading "🔬 Midscene Automated Testing Demo" [level=2] [ref=e19]
      - paragraph [ref=e20]: This is a Tauri-powered rich text editor built for Midscene E2E testing demonstration. Midscene can use AI to locate elements by natural language description and perform automated testing. Try editing text, formatting, adding links, images, and tables!
      - generic [ref=e22]: "Editor features: Bold, Italic, Underline, Headings, Lists, Tables, Links, Images, Code blocks, Task lists"
    - generic [ref=e23]:
      - toolbar "Text formatting" [ref=e24]:
        - generic [ref=e25]:
          - button "Bold" [ref=e26] [cursor=pointer]:
            - strong [ref=e27]: B
          - button "Italic" [ref=e28] [cursor=pointer]:
            - emphasis [ref=e29]: I
          - button "Underline" [ref=e30] [cursor=pointer]: U
          - button "Strikethrough" [ref=e31] [cursor=pointer]: S
          - button "Highlight" [ref=e32] [cursor=pointer]: H
          - button "Inline Code" [ref=e33] [cursor=pointer]: </>
        - generic [ref=e34]:
          - button "Heading 1" [ref=e35] [cursor=pointer]: H1
          - button "Heading 2" [ref=e36] [cursor=pointer]: H2
          - button "Heading 3" [ref=e37] [cursor=pointer]: H3
        - generic [ref=e38]:
          - button "Bullet List" [ref=e39] [cursor=pointer]: • List
          - button "Ordered List" [ref=e40] [cursor=pointer]: 1. List
          - button "Task List" [ref=e41] [cursor=pointer]: ☑ Task
          - button "Blockquote" [ref=e42] [cursor=pointer]: ❝
          - button "Code Block" [ref=e43] [cursor=pointer]: "{ }"
        - generic [ref=e44]:
          - button "Align Left" [ref=e45] [cursor=pointer]: ⬅
          - button "Align Center" [ref=e46] [cursor=pointer]: ⬌
          - button "Align Right" [ref=e47] [cursor=pointer]: ➡
        - generic [ref=e48]:
          - button "Add Link" [ref=e49] [cursor=pointer]: 🔗 Link
          - button "Add Image" [ref=e50] [cursor=pointer]: 🖼 Image
          - button "Add Table" [ref=e51] [cursor=pointer]: 📊 Table
        - generic [ref=e52]:
          - button "Undo" [disabled] [ref=e53] [cursor=pointer]: ↩
          - button "Redo" [disabled] [ref=e54] [cursor=pointer]: ↪
      - paragraph [ref=e58]: Start writing your document... Type / for commands
      - generic [ref=e59]:
        - generic [ref=e60]: 0 words
        - generic [ref=e61]: 0 characters
    - generic [ref=e62]:
      - generic "HTML preview" [ref=e63]:
        - heading "📄 HTML Output" [level=3] [ref=e64]
        - generic [ref=e65]: <p>Start typing to see HTML output...</p>
      - generic "Text preview" [ref=e66]:
        - heading "📝 Plain Text Output" [level=3] [ref=e67]
        - generic [ref=e68]: Start typing to see plain text output...
    - complementary "Test instructions" [ref=e69]:
      - heading "🧪 Midscene Test Scenarios" [level=2] [ref=e70]
      - generic [ref=e71]:
        - generic [ref=e72]:
          - text: 1. Text Editing
          - list [ref=e73]:
            - listitem [ref=e74]: Type content in the editor
            - listitem [ref=e75]: Use toolbar to format text
            - listitem [ref=e76]: Verify HTML/text output
        - generic [ref=e77]:
          - text: 2. Document Management
          - list [ref=e78]:
            - listitem [ref=e79]: Change document title
            - listitem [ref=e80]: Save the document
            - listitem [ref=e81]: Export as HTML/Markdown
        - generic [ref=e82]:
          - text: 3. AI-Powered Testing
          - list [ref=e83]:
            - listitem [ref=e84]: Midscene locates elements by description
            - listitem [ref=e85]: Asserts content correctness
            - listitem [ref=e86]: Validates UI interactions
```