import { Sets } from "./components/sets";

export default function FlashcardPage() {

  return (
    <div className="flex flex-1 flex-col p-4">
      <div className="bg-muted/50 flex-1 rounded-xl md:min-h-min">
        <Sets title="Personal Sets" />
        <Sets title="Shared Sets" />
        <Sets title="Public Sets" />
      </div>
    </div>
  );
}