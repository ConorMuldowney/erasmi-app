"use client"
import { useState } from 'react';
import { Button, Input, Radio, Select, Toggle } from '@/components/ui';
import { useResultStore } from '@/store';

const languageOptions = [
  { id: 1, label: "English", value: "English" },
  { id: 2, label: "Dutch", value: "Dutch" },
  { id: 3, label: "French", value: "French" }
]

const levelOptions = [
  { id: 1, label: "A1", value: "A1" },
  { id: 2, label: "A2", value: "A2" },
  { id: 3, label: "B1", value: "B1" },
  { id: 4, label: "B2", value: "B2" },
  { id: 5, label: "C1", value: "C1" },
  { id: 6, label: "C2", value: "C2" }
]

const tenseOptions = [
  { label: "Present Simple", value: "present simple" },
  { label: "Present Perfect", value: "present perfect" },
  { label: "Past Simple", value: "past simple" },
  { label: "Past Perfect", value: "past perfect" },
  { label: "Future Simple", value: "future simple" },
  { label: "Future Perfect", value: "future perfect" },
  { label: "Future Continuous / Imperfect", value: "future continous or future perfect" },
  { label: "Conditional Perfect", value: "conditional perfect" }
]

// const DUMMY_SENTENCE = "The cat is sleeping under the big tree.";
// const DUMMY_RESULT = `Your translation is not completely correct. Here are a few points to consider:

// 1. **Verb Conjugation**  
//    The Dutch verb "slapen" means "to sleep."  
//    Its correct conjugation for "the cat is sleeping" (present tense) is **"slaapt"**, not **"slapt."**

// 2. **Definite vs. Indefinite Article**  
//    In the sentence "The cat is sleeping," **"de"** is the correct Dutch definite article for "the."  
//    For "the big tree," it should be **"de grote boom."**

// 3. **Noun Translation**  
//    The English word **"tree"** translates to **"boom"** in Dutch.  
//    So, "tree" should be translated to **"boom."**

// 4. **Adjective Agreement**  
//    In Dutch, the adjective **"big"** translates to **"groot."**  
//    Because of the definite article and the noun gender, it becomes **"grote"** in this context.

// ✅ **Correct Translation**: "De kat slaapt onder de grote boom."`;

export default function Home() {
  const [level, setLevel] = useState<string>('A2');
  const [tense, setTense] = useState<string>('present simple');
  const [useNegation, setUseNegation] = useState<boolean>(false);
  const [useSeparable, setUseSeparable] = useState<boolean>(false);
  const [useClauses, setUseClauses] = useState<boolean>(false);
  const [nativeLang, setNativeLang] = useState<string>('English');
  const [targetLang, setTargetLang] = useState<string>('Dutch');
  const [sentence, setSentence] = useState<string>('');
  const [userTranslation, setUserTranslation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const { setResult } = useResultStore();

  const generateSentence = async () => {
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          nativeLang,
          tense,
          useClauses,
          useSeparable,
          useNegation,
        }),
      });
      const data = await res.json();
      setSentence(data.sentence);
      // setSentence(DUMMY_SENTENCE);
    } catch (error) {
      setSentence(`Error generating sentence. ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const checkTranslation = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/check-translation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentence,
          level,
          userTranslation,
          targetLang,
          nativeLang,
        }),
      });
      const data = await res.json();
      setResult(data.feedback.replace(/\\ /g, '\n'));
      // setResult(DUMMY_RESULT)
    } catch (error) {
      setSentence(`Error generating sentence. ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-4 h-full w-full overflow-auto">
      <div className="rounded-xl shadow-md p-4 sm:p-6 space-y-6 w-full max-w-xl mx-auto">
        <div className="space-y-4">
          
          {/* Language Selection */}
          <div>
            <label className="block text-sm font-medium">Native Language</label>
            <Select
              value={nativeLang}
              onChange={setNativeLang}
              options={languageOptions}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Desired Language</label>
            <Select
              value={targetLang}
              onChange={setTargetLang}
              options={languageOptions}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Learning Level</label>
            <Select
              value={level}
              onChange={setLevel}
              options={levelOptions}
            />
          </div>

          {/* Tense and Toggles */}
          <div className="flex flex-col gap-y-6 md:flex-row md:gap-x-6">
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-medium">Tense</label>
              <Radio
                value={tense}
                options={tenseOptions}
                onChange={setTense}
              />
            </div>

            <div className="w-full md:w-1/2 space-y-4">
              <div>
                <label className="block text-sm font-medium">Use clauses?</label>
                <Toggle
                  checked={useClauses}
                  onChange={setUseClauses}
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Use separable verbs?</label>
                <Toggle
                  checked={useSeparable}
                  onChange={setUseSeparable}
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Use negation?</label>
                <Toggle
                  checked={useNegation}
                  onChange={setUseNegation}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <Button
            className="w-full"
            onClick={() => {
              setUserTranslation('')
              generateSentence()
            }}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Sentence'}
          </Button>

          {/* Sentence Display */}
          {sentence && (
            <div className="py-2 text-center font-medium">
              Translate: <span className="italic">{sentence}</span>
            </div>
          )}

          {/* Translation Input */}
          {sentence && (
            <div className="space-y-4">
              <Input
                className="w-full"
                placeholder="Your Translation"
                type="text"
                value={userTranslation}
                onChange={setUserTranslation}
              />
              <Button
                className="w-full"
                onClick={checkTranslation}
                disabled={loading}
              >
                {loading ? 'Checking...' : 'Check Translation'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
