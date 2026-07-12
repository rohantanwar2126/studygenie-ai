export interface Question { question: string; options: string[]; correctAnswerIndex: number; }
export interface FlashcardData { _id?: string; front: string; back: string; status: "new" | "know" | "review"; }
export interface NoteData { _id: string; title: string; originalText?: string; summary?: string; createdAt: string; quiz?: { _id: string; questions: Question[]; scoreHistory: { score: number; date: string }[] }; flashcards?: FlashcardData[]; }
