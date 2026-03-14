import { useState } from "react";

export function useProfile() {
  const [notifications, setNotifications] = useState([
    { id: "reminders", label: "Study Reminders", desc: "Daily reminder to study", on: true },
    { id: "results", label: "Quiz Results", desc: "Notify when quiz is graded", on: true },
    { id: "replies", label: "Community Replies", desc: "When someone answers your question", on: true },
    { id: "ai", label: "AI Recommendations", desc: "Suggested lessons from AI tutor", on: true },
    { id: "leaderboard", label: "Leaderboard Updates", desc: "Ranking changes", on: false },
    { id: "parent", label: "Parent Updates", desc: "When parent views progress", on: false },
  ]);

  const toggleNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, on: !n.on } : n));
  };

  return { notifications, toggleNotification };
}
