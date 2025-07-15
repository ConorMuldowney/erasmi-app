'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import {
  RadioGroup,
  RadioGroupItem
} from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { useResultStore } from '@/store'

const languageOptions = [
  { label: "English", value: "English" },
  { label: "Dutch", value: "Dutch" },
  { label: "French", value: "French" }
]

const levelOptions = [
  { label: "A1", value: "A1" },
  { label: "A2", value: "A2" },
  { label: "B1", value: "B1" },
  { label: "B2", value: "B2" },
  { label: "C1", value: "C1" },
  { label: "C2", value: "C2" }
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

export default function Home() {
  const [level, setLevel] = useState('A2')
  const [tense, setTense] = useState('present simple')
  const [useNegation, setUseNegation] = useState(false)
  const [useSeparable, setUseSeparable] = useState(false)
  const [useClauses, setUseClauses] = useState(false)
  const [nativeLang, setNativeLang] = useState('English')
  const [targetLang, setTargetLang] = useState('Dutch')
  const [sentence, setSentence] = useState('')
  const [userTranslation, setUserTranslation] = useState('')
  const [loading, setLoading] = useState(false)

  const { setResult } = useResultStore()

  const generateSentence = async () => {
    setLoading(true)
    setResult('')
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
          useNegation
        })
      })
      const data = await res.json()
      setSentence(data.sentence)
    } catch (error) {
      setSentence(`Error generating sentence. ${error}`)
    } finally {
      setLoading(false)
    }
  }

  const checkTranslation = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/check-translation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentence,
          level,
          userTranslation,
          targetLang,
          nativeLang
        })
      })
      const data = await res.json()
      setResult(data.feedback.replace(/\\ /g, '\n'))
    } catch (error) {
      setSentence(`Error checking translation. ${error}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div>
        <Label>Native Language</Label>
        <Select value={nativeLang} onValueChange={setNativeLang}>
          <SelectTrigger>
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {languageOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Target Language</Label>
        <Select value={targetLang} onValueChange={setTargetLang}>
          <SelectTrigger>
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {languageOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Level</Label>
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger>
            <SelectValue placeholder="Select level" />
          </SelectTrigger>
          <SelectContent>
            {levelOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Tense</Label>
        <RadioGroup value={tense} onValueChange={setTense}>
          {tenseOptions.map((opt) => (
            <div key={opt.value} className="flex items-center space-x-2">
              <RadioGroupItem value={opt.value} id={opt.value} />
              <Label htmlFor={opt.value}>{opt.label}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Use Clauses</Label>
          <Switch checked={useClauses} onCheckedChange={setUseClauses} />
        </div>
        <div className="flex items-center justify-between">
          <Label>Use Separable Verbs</Label>
          <Switch checked={useSeparable} onCheckedChange={setUseSeparable} />
        </div>
        <div className="flex items-center justify-between">
          <Label>Use Negation</Label>
          <Switch checked={useNegation} onCheckedChange={setUseNegation} />
        </div>
      </div>

      {/* Action Buttons */}
      <div>
        <Button onClick={() => {
          setUserTranslation('')
          generateSentence()
        }} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Sentence'}
        </Button>
      </div>

      {/* Translation Section */}
      {sentence && (
        <div>
          <p>Translate: <em>{sentence}</em></p>
          <Input
            value={userTranslation}
            onChange={(e) => setUserTranslation(e.target.value)}
            placeholder="Your translation"
          />
          <Button onClick={checkTranslation} disabled={loading}>
            {loading ? 'Checking...' : 'Check Translation'}
          </Button>
        </div>
      )}
    </div>
  )
}
