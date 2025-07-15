import ReactMarkdown from 'react-markdown'

interface FeedbackProps {
  result: string
}

export default function Feedback({ result }: FeedbackProps) {
  return (
    <div className="w-full h-full overflow-auto px-4 py-6">
      <div className="mx-auto w-full max-w-2xl space-y-6 rounded-xl border p-6 shadow-sm">
        <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
