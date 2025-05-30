"use client"
import ReactMarkdown from 'react-markdown';

interface FeedbackProps {
  result: string;
}

export default function Feedback({ result }: FeedbackProps) {
  return (
    <main className="p-4 sm:p-6 md:p-8 h-full w-full overflow-auto">
      <div className="rounded-xl shadow-md p-4 sm:p-6 space-y-6 w-full max-w-xl mx-auto">
        <div className="prose prose-sm sm:prose-base md:prose-lg w-full max-w-none">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      </div>
    </main>
  );
}