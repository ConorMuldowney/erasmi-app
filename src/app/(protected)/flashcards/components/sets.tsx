'use client';

import { ChevronDown, ChevronUp, TrendingUp, TrendingDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from 'next/navigation';

const cards = [
  {
    id: "ckv1vjytq0000l8t8h1d9v1wq",
    title: "Introduce Yourself",
    description: "Share your background and interests.",
    category: "Introduction",
    trend: "up",
    timesOpened: 120,
    trendValue: "+15%",
    footer: "Updated recently",
  },
  {
    id: "ckv1vjytq0001l8t8h1d9v1wr",
    title: "Conversation Starters",
    description: "Engage in casual dialogues.",
    category: "Speaking",
    trend: "down",
    timesOpened: 80,
    trendValue: "-10%",
    footer: "Needs attention",
  },
  {
    id: "ckv1vjytq0002l8t8h1d9v1ws",
    title: "Grammar Essentials",
    description: "Learn the fundamental rules of grammar.",
    category: "Grammar",
    trend: "up",
    timesOpened: 100,
    trendValue: "+5%",
    footer: "Popular among users",
  },
  {
    id: "ckv1vjytq0003l8t8h1d9v1wt",
    title: "Daily Routines",
    description: "Talk about your day-to-day activities.",
    category: "Vocabulary",
    trend: "up",
    timesOpened: 95,
    trendValue: "+8%",
    footer: "Great for A2 learners",
  },
  {
    id: "ckv1vjytq0004l8t8h1d9v1wu",
    title: "Shopping & Prices",
    description: "Practice dialogues for stores and markets.",
    category: "Situational",
    trend: "down",
    timesOpened: 60,
    trendValue: "-5%",
    footer: "Due for update",
  },
  {
    id: "ckv1vjytq0005l8t8h1d9v1wv",
    title: "Modal Verbs",
    description: "Master verbs like 'can', 'must', and 'should'.",
    category: "Grammar",
    trend: "up",
    timesOpened: 110,
    trendValue: "+12%",
    footer: "Frequently revised",
  },
  {
    id: "ckv1vjytq0006l8t8h1d9v1ww",
    title: "Travel & Transport",
    description: "Discuss how you get around and travel plans.",
    category: "Speaking",
    trend: "up",
    timesOpened: 70,
    trendValue: "+7%",
    footer: "Recently expanded",
  },
  {
    id: "ckv1vjytq0007l8t8h1d9v1wx",
    title: "Food & Drinks",
    description: "Talk about meals, preferences, and restaurants.",
    category: "Vocabulary",
    trend: "down",
    timesOpened: 85,
    trendValue: "-3%",
    footer: "User feedback mixed",
  },
  {
    id: "ckv1vjytq0008l8t8h1d9v1wy",
    title: "Giving Directions",
    description: "Learn how to ask for and give directions.",
    category: "Situational",
    trend: "up",
    timesOpened: 65,
    trendValue: "+9%",
    footer: "Updated this week",
  },
  {
    id: "ckv1vjytq0009l8t8h1d9v1wz",
    title: "Health & Appointments",
    description: "Discuss symptoms and schedule visits.",
    category: "Situational",
    trend: "up",
    timesOpened: 90,
    trendValue: "+6%",
    footer: "Helpful for newcomers",
  },
];

export function Sets({ title = "Flashcard Sets" }: { title?: string }) {
  const [open, setOpen] = useState(true);
  const router = useRouter();

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between m-auto w-full px-6 py-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        <CollapsibleTrigger asChild>
          <Button className="cursor-pointer" variant="ghost" size="sm">
            {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-1 md:grid-cols-2 lg:px-6 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card">
          {cards.map((card) => (
            <Card
              className="@container/card cursor-pointer"
              key={card.id}
              onClick={() => router.push(`/flashcards/${card.id}`)}
            >
              <CardHeader>
                <CardDescription>{card.description}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {card.title}
                </CardTitle>
                <CardAction>
                  <Badge variant="outline">
                    {card.trend === "up" ? (
                      <TrendingUp className="text-green-500" />
                    ) : (
                      <TrendingDown className="text-red-500" />
                    )}
                    {card.trendValue}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  {card.footer}
                </div>
                <div className="text-muted-foreground">
                  Opened <span className="font-bold">{card.timesOpened}</span> times in the last 6 months
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}