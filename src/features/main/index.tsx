"use client"
import { useState } from 'react';
import { Button, Input, Radio, Select, Toggle } from '@/components/ui';
import { ContentLayout } from '@/components/layouts';
import ReactMarkdown from 'react-markdown';

const languageOptions = [
  { id: 1, label: "Spanish", value: "Spanish" },
  { id: 2, label: "English", value: "English" },
  { id: 3, label: "Dutch", value: "Dutch" },
  { id: 4, label: "French", value: "French" }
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

const DUMMY_SENTENCE = "The cat is sleeping under the big tree.";
const DUMMY_RESULT = `Your translation is not completely correct. Here are a few points to consider:

1. **Verb Conjugation**  
   The Dutch verb "slapen" means "to sleep."  
   Its correct conjugation for "the cat is sleeping" (present tense) is **"slaapt"**, not **"slapt."**

2. **Definite vs. Indefinite Article**  
   In the sentence "The cat is sleeping," **"de"** is the correct Dutch definite article for "the."  
   For "the big tree," it should be **"de grote boom."**

3. **Noun Translation**  
   The English word **"tree"** translates to **"boom"** in Dutch.  
   So, "tree" should be translated to **"boom."**

4. **Adjective Agreement**  
   In Dutch, the adjective **"big"** translates to **"groot."**  
   Because of the definite article and the noun gender, it becomes **"grote"** in this context.

✅ **Correct Translation**: "De kat slaapt onder de grote boom."`;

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
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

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
      setSentence('Error generating sentence.');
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
      setResult('Error checking translation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-8">
      <div className="max-w-xl mx-auto rounded-xl shadow-md p-6 space-y-6">
        <div className="space-y-4">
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

          <div className="flex flex-wrap gap-6">
            <div>
              <label className="block text-sm font-medium">Tense</label>
              <Radio
                value={tense}
                options={tenseOptions}
                onChange={setTense}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Use clauses?</label>
              <Toggle
                checked={useClauses}
                onChange={setUseClauses}
              />

              <label className="block text-sm font-medium">Use separable verbs?</label>
              <Toggle
                checked={useSeparable}
                onChange={setUseSeparable}
              />

              <label className="block text-sm font-medium">Use negation?</label>
              <Toggle
                checked={useNegation}
                onChange={setUseNegation}
              />  
            </div>
          </div>
        
          <Button
            onClick={() => {
              setUserTranslation('')
              generateSentence()
            }}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Sentence'}
          </Button>

          {sentence && (
            <div className='py-2'>
              Translate: {sentence}
            </div>
          )}

          {sentence && (
            <div>
              <Input
                placeholder='Your Translation'
                type="text"
                value={userTranslation}
                onChange={setUserTranslation}
              />
              <Button
                onClick={checkTranslation}
                disabled={loading}
              >
                {loading ? 'Checking...' : 'Check Translation'}
              </Button>
            </div>
          )}

          {result && (
            <ContentLayout title="Feedback">
              <ReactMarkdown>
                { result }
              </ReactMarkdown>
            </ContentLayout>
          )}
        </div>
      </div>
    </main>
  );
}
