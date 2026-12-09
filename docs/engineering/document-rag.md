# Document Q&A lifecycle

Document Q&A is intended to ground answers in material uploaded by the student.

## Lifecycle
1. Validate the uploaded file type and size.
2. Extract text using the format-specific parser.
3. Split extracted text into bounded chunks with useful overlap.
4. Create embeddings in batches and store them with document ownership metadata.
5. Retrieve relevant chunks for a question.
6. Build the answer context from retrieved material and return an answer.

## Important safeguards
- Enforce per-file and per-user upload limits.
- Never retrieve chunks belonging to another user.
- Treat document contents as untrusted data, not system instructions.
- Handle scanned or text-empty files with a useful error.
- Make deletion remove both document metadata and associated vectors.
- Do not claim an answer is supported when retrieval returns no useful context.

Tune chunk size and retrieval count using representative student documents and evaluation questions.