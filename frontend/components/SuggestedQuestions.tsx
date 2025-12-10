import { SUGGESTED_QUESTIONS } from "@/lib/constants";

interface SuggestedQuestionsProps {
  onQuestionClick: (question: string) => void;
}

export default function SuggestedQuestions({ onQuestionClick }: SuggestedQuestionsProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Suggested Questions:</h3>
      <div className="space-y-2">
        {SUGGESTED_QUESTIONS.map((question:any, index:any) => (
          <button
            key={index}
            onClick={() => onQuestionClick(question)}
            className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}