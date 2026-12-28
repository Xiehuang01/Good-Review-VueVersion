---
name: good-review-bank-generator
description: Generate structured, import-ready Good Review JSON question banks from study materials (PDF, Word, Markdown, slides, lecture notes, code, images, or topics). Supports all 5 question types (单选, 多选, 判断, 填空, 简答) with explanations and automatic schema validation. Use when the user wants to create a question bank, turn notes/documents into practice quizzes, generate specific question types, or export JSON for Good Review.
---

# Good Review Question Bank Generator

Generate high-quality, import-ready JSON question banks for **Good Review** covering any combination of its 5 supported question types: `单选` (Single Choice), `多选` (Multiple Choice), `判断` (True/False), `填空` (Fill-in-the-Blank), and `简答` (Short Answer).

## Workflow

### 1. Gather Scope & Source Material
Determine from the user's request (or infer sensibly from the provided material):
- **Source material**: PDF, Word, Markdown, code files, pasted notes, screenshots, or a target subject/chapter.
- **Target question types & counts**: If the user specifies counts (e.g., *"15 道单选 + 5 道多选 + 10 道判断 + 5 道填空 + 3 道简答"*), follow them strictly. Otherwise choose a balanced mix suited to the material (typically 10–25 questions covering key concepts).
- **Language & difficulty**: Match the language of the source material (Chinese by default unless the source/user is in English) and target exam-relevant conceptual understanding rather than trivia.

### 2. Strict JSON Output Schema

Output a single JSON object with this exact top-level structure:

```json
{
  "name": "题库名称（简明清晰，如：操作系统第3章-内存管理）",
  "items": [
    {
      "id": 1,
      "type": "单选",
      "title": "题干内容",
      "options": [
        { "label": "A", "text": "选项内容" }
      ],
      "correctAnswer": ["正确选项的完整文本"],
      "explanation": "简明解析，说明为什么选该答案及其他干扰项错在哪里"
    }
  ]
}
```

### 3. Type-Specific Rules (All 5 Supported Types)

1. **`单选` (Single Choice)**
   - `type`: `"单选"`
   - `options`: 4 distinct options labeled `"A"`, `"B"`, `"C"`, `"D"` (avoid lazy *"以上都对"* / *"以上都不对"* unless meaningful).
   - `correctAnswer`: 1-element array containing the **exact full `text`** of the correct option (Good Review also accepts option letters like `["B"]`, but full option text guarantees 100% compatibility across all versions).
   - `explanation`: Brief, clear explanation of why the answer is right.

2. **`多选` (Multiple Choice)**
   - `type`: `"多选"`
   - `options`: 4–5 distinct options labeled `"A"`–`"E"`.
   - `correctAnswer`: Array of **2 or more** exact full `text` values of all correct options.
   - `explanation`: Explain why each selected option is correct and why distractors are wrong.

3. **`判断` (True / False)**
   - `type`: `"判断"`
   - `title`: A single clear, unambiguous declarative statement (avoid double negatives).
   - `options`: Always include:
     ```json
     [
       { "label": "true", "text": "正确" },
       { "label": "false", "text": "错误" }
     ]
     ```
   - `correctAnswer`: `["正确"]` or `["错误"]`.
   - `explanation`: Briefly justify why the statement is true or correct the false part.

4. **`填空` (Fill-in-the-Blank)**
   - `type`: `"填空"`
   - `title`: Mark every blank explicitly using four underscores `____` (never rely on bare spaces).
   - `options`: `[]`
   - `correctAnswer`: Ordered array with **exact 1-to-1 correspondence** to the number of `____` blanks in `title`.
   - Keep each blank concise (a term, keyword, formula value, or short phrase). Do **not** include `(1)` or `第1空：` prefixes inside answer strings.

5. **`简答` (Short Answer / Subjective)**
   - `type`: `"简答"`
   - `title`: Clear exam-style question (definitions, comparisons, principles, calculations, or code analysis).
   - `options`: `[]`
   - `correctAnswer`: 1-element array containing a well-structured reference answer (use `\n` for numbered key points).
   - `explanation`: Key grading rubric points, memory tips, or common pitfalls.

### 4. Quality & Formatting Checklist (Verify Before Returning)
- [ ] Valid RFC 8259 JSON (double quotes only, no trailing commas, no comments, properly escaped `\n` and `\"`).
- [ ] Sequential integer `id` starting from `1` with no duplicates.
- [ ] Every `type` is strictly one of `"单选"`, `"多选"`, `"判断"`, `"填空"`, `"简答"`.
- [ ] For `单选` and `多选`, every string in `correctAnswer` exactly matches an `options[i].text`.
- [ ] For `填空`, the number of `____` markers in `title` equals `correctAnswer.length`.
- [ ] All factual answers are verified against the provided study material (if the source material contains errors or omits answers, derive accurate answers and note key reasoning in `explanation`).
- [ ] No third-party platform URLs, scraped metadata (`source`, `ts`, `selectedAnswer`), or filler prose inside the JSON.

### 5. Delivery
- If working in a file-enabled agent environment and the user asks for a file (or the bank exceeds ~20 questions), save the JSON directly to a `.json` file (e.g., `<topic>-bank.json`) and tell the user they can drag-and-drop it into Good Review's **导入 (Import)** page.
- Otherwise, output the JSON inside a single clean ```` ```json ```` fenced code block so the user can paste it straight into Good Review's **导入 (Import)** page (Good Review automatically extracts JSON from Markdown code blocks).

See [references/examples.json](./references/examples.json) for a complete reference example containing all 5 question types.
