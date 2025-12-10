import { Message } from '@/types';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  return (
    <div
      className={`flex gap-3 ${
        message.type === 'user' ? 'justify-end' : 'justify-start'
      }`}
    >
      {message.type === 'bot' && (
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      <div
        className={`max-w-2xl rounded-lg px-4 py-3 ${
          message.type === 'user'
            ? 'bg-blue-500 text-white'
            : 'bg-white border border-gray-200 shadow-sm'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        {message.relatedFaqs && message.relatedFaqs.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-2 font-medium">Related questions:</p>
            <ul className="space-y-1">
              {message.relatedFaqs.map((faq) => (
                <li key={faq._id} className="text-xs text-blue-600 hover:underline cursor-pointer">
                  • {faq.question}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {message.type === 'user' && (
        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
}