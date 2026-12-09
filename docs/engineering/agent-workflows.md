# Agent workflows

Campus AI uses a supervisor to route student requests to specialist workflows.

## Supported intents
The project currently documents research, homework, quiz, notes, flashcard, feedback, document, and planner intents.

## Routing guidance
- Prefer the narrowest intent that satisfies the student's request.
- Treat uploaded-document questions as document work when the answer must be grounded in a student's files.
- Use planner intent when the request includes a deadline or a request to organize study time.
- If intent is ambiguous, ask a clarifying question rather than inventing context.

## Quality expectations
Specialist outputs should be clear about uncertainty, avoid fabricated citations, and stay within the requested task. Keep prompts and routing rules version-controlled, and add regression tests whenever routing behavior changes.