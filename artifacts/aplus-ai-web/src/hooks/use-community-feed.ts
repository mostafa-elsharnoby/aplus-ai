import { useState } from "react";

export interface Answer {
  author: string;
  avatar: string;
  text: string;
  likes: number;
}

export interface Question {
  id: number;
  author: string;
  avatar: string;
  question: string;
  subject: string;
  time: string;
  answers: number;
  likes: number;
  aiAnswer: string;
  studentAnswers: Answer[];
}

const initialQuestions: Question[] = [
  {
    id: 1,
    author: "Ahmed H.",
    avatar: "AH",
    question: "How do I simplify fractions?",
    subject: "Math",
    time: "2 hours ago",
    answers: 3,
    likes: 8,
    aiAnswer: "To simplify fractions, divide both the numerator and denominator by their Greatest Common Factor (GCF). For example: 6/8 → GCF is 2 → 6÷2 / 8÷2 = 3/4.",
    studentAnswers: [
      { author: "Sara M.", avatar: "SM", text: "Find the biggest number that divides both top and bottom evenly!", likes: 4 },
      { author: "Omar K.", avatar: "OK", text: "I like to use prime factorization — it always works for me.", likes: 2 },
    ],
  },
  {
    id: 2,
    author: "Fatima A.",
    avatar: "FA",
    question: "Can someone explain photosynthesis simply?",
    subject: "Science",
    time: "5 hours ago",
    answers: 5,
    likes: 12,
    aiAnswer: "Photosynthesis is how plants make food using sunlight, water, and CO₂. The formula: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    studentAnswers: [
      { author: "Ahmed H.", avatar: "AH", text: "Think of it like a plant cooking — sunlight is the stove, water and air are ingredients, and sugar is the meal!", likes: 7 },
    ],
  },
];

export function useCommunityFeed() {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);

  const addQuestion = (text: string, subject: string = "General") => {
    const newQ: Question = {
      id: Date.now(),
      author: "Ahmed H.",
      avatar: "AH",
      question: text,
      subject,
      time: "Just now",
      answers: 0,
      likes: 0,
      aiAnswer: "Generating verified AI answer...",
      studentAnswers: [],
    };
    setQuestions([newQ, ...questions]);
  };

  const likeQuestion = (id: number) => {
    setQuestions(qs => qs.map(q => q.id === id ? { ...q, likes: q.likes + 1 } : q));
  };

  return { questions, addQuestion, likeQuestion };
}
