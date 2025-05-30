"use client"
import ReactMarkdown from 'react-markdown';

interface FeedbackProps {
  result: string;
}

export default function Feedback({ result }: FeedbackProps) {
  return (
    <main className="p-8 h-full w-full flex items-center justify-center min-h-screen">
      <div className="rounded-xl shadow-md p-6 space-y-6 w-full h-full overflow-auto">
        <div className="items-center justify-center">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      </div>
    </main>
  );
}
