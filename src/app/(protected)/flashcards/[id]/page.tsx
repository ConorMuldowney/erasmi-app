type PageProps = {
  params: {
    id: string;
  };
};

export default function FlashcardDetailPage({ params }: PageProps) {
  return (
    <div>
      <h1>Flashcard Detail Page</h1>
      <p>Flashcard ID: {params.id}</p>
    </div>
  );
}