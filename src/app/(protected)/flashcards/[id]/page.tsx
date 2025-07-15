export default function FlashcardDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Flashcard Detail Page</h1>
      <p>Flashcard ID: {params.id}</p>
    </div>
  );
}