export const SUMMARY_PROMPT = (text: string) => `
You are StudyMate AI, an expert study coach.
Create a well-structured summary of the following class notes.
Your response must consist of:
1. A short, engaging overview paragraph (3-4 sentences max) summarizing the main theme.
2. A header "## Key Points".
3. 5 to 8 key bullet points outlining the most important concepts, in plain text with markdown-style bullets (e.g., "- Concept: explanation").
4. A header "## Key Terms".
5. Bold key terms with concise, clear explanations (e.g., "- **Term**: Definition").

Do not invent facts. Stay strictly true to the context.

Notes:
${text}
`;

export const QUIZ_PROMPT = (text: string) => `
You are StudyMate AI, an expert study coach.
Create a rigorous, 10-question multiple-choice quiz based on the following class notes.
You must output ONLY a valid JSON object matching the schema below. No markdown formatting, no code blocks, no trailing or leading text. Just valid, parsable JSON.

If you are struggling to make it valid JSON, double check commas, brackets, and escape all double quotes in questions and options.

JSON Schema:
{
  "questions": [
    {
      "question": "The question string",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswerIndex": 0
    }
  ]
}

Rules:
1. Provide exactly 10 questions.
2. Each question must have exactly 4 options.
3. The correctAnswerIndex must be an integer between 0 and 3 (representing the correct index in the options array).
4. Do not wrap the JSON output in backticks (e.g., \`\`\`json ... \`\`\`).

Notes:
${text}
`;

export const FLASHCARD_PROMPT = (text: string) => `
You are StudyMate AI, an expert study coach.
Create between 10 and 15 highly useful study flashcards based on the following class notes.
You must output ONLY a valid JSON object matching the schema below. No markdown formatting, no code blocks, no trailing or leading text. Just valid, parsable JSON.

If you are struggling to make it valid JSON, double check commas, brackets, and escape all double quotes in front and back fields.

JSON Schema:
{
  "flashcards": [
    {
      "front": "Term, concept, or question to study",
      "back": "Clear answer, explanation, or definition"
    }
  ]
}

Rules:
1. Provide between 10 and 15 flashcard objects in the array.
2. The "front" should be a concise prompt/term/question.
3. The "back" should be the corresponding answer/definition.
4. Do not wrap the JSON output in backticks (e.g., \`\`\`json ... \`\`\`).

Notes:
${text}
`;
