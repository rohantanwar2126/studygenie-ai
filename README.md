# StudyMate AI

An aqua-themed AI study assistant built with Next.js 14, MongoDB, Firebase Authentication, Google Gemini, and PDF text extraction.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in all values.
3. In Firebase Console, enable **Email/Password** and **Google** authentication. Add `localhost` to authorized domains if needed.
4. Create a MongoDB database and set `MONGODB_URI`.
5. Create a Firebase service account. Use its project ID, client email, and private key for the server-side `FIREBASE_*` variables (keep `\\n` escapes in the private key).
6. Obtain a Gemini API key and set `GEMINI_API_KEY`.
7. Start development: `npm run dev`.

Open `http://localhost:3000`. Sign in, paste notes or upload a text-based PDF, then generate a summary, quiz, or flashcards.

## Architecture

- `app/api`: protected Route Handler APIs for notes, AI generation, quiz results, and flashcard status.
- `models`: Mongoose User, NoteSet, Quiz, and Flashcard schemas.
- `lib/gemini.ts`: central Gemini calls plus fence-safe strict JSON parsing.
- `context/AuthContext.tsx`: persistent Firebase client session state.

The API verifies Firebase ID tokens server-side before every data operation. PDF uploads are limited to 10 MB and stored as extracted text; original binary files are not retained.
