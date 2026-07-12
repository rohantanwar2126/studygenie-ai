import { create } from "zustand";
import type { NoteData } from "@/lib/types";

interface QuizState {
  activeNoteSet: NoteData | null;
  quizStarted: boolean;
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  answers: number[];
  quizDone: boolean;
  setActiveNoteSet: (note: NoteData | null) => void;
  startQuiz: () => void;
  pickAnswer: (index: number) => void;
  nextQuestion: (onSubmitScore: (score: number) => Promise<void>) => Promise<void>;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  activeNoteSet: null,
  quizStarted: false,
  currentQuestionIndex: 0,
  selectedAnswer: null,
  answers: [],
  quizDone: false,

  setActiveNoteSet: (note) => set({ activeNoteSet: note }),

  startQuiz: () => set({
    quizStarted: true,
    currentQuestionIndex: 0,
    selectedAnswer: null,
    answers: [],
    quizDone: false,
  }),

  pickAnswer: (index) => set({ selectedAnswer: index }),

  nextQuestion: async (onSubmitScore) => {
    const { currentQuestionIndex, selectedAnswer, answers, activeNoteSet } = get();
    if (selectedAnswer === null || !activeNoteSet || !activeNoteSet.quiz) return;

    const newAnswers = [...answers, selectedAnswer];
    const isLastQuestion = currentQuestionIndex === activeNoteSet.quiz.questions.length - 1;

    if (isLastQuestion) {
      // Calculate final score
      const finalScore = newAnswers.reduce(
        (acc, curr, index) =>
          acc + (curr === activeNoteSet.quiz!.questions[index].correctAnswerIndex ? 1 : 0),
        0
      );
      
      set({ answers: newAnswers, quizDone: true });
      await onSubmitScore(finalScore);
    } else {
      set({
        answers: newAnswers,
        currentQuestionIndex: currentQuestionIndex + 1,
        selectedAnswer: null,
      });
    }
  },

  resetQuiz: () => set({
    quizStarted: false,
    currentQuestionIndex: 0,
    selectedAnswer: null,
    answers: [],
    quizDone: false,
  }),
}));
