import { TrendingUp, TrendingDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const cards = [{
  title: "Introduce Yourself",
  description: "Share your background and interests.",
  category: "Introduction",
  trend: "up",
  timesStudied: 120,
  trendValue: "+15%",
  footer: "Updated recently",
}, {
  title: "Conversation Starters",
  description: "Engage in casual dialogues.",
  category: "Speaking",
  trend: "down",
  timesStudied: 80,
  trendValue: "-10%",
  footer: "Needs attention",
}, {
  title: "Grammar Essentials",
  description: "Learn the fundamental rules of grammar.",
  category: "Grammar",
  trend: "up",
  timesStudied: 100,
  trendValue: "+5%",
  footer: "Popular among users",
}]

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((card, index) => (
        <Card className="@container/card">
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
            Studied {card.timesStudied} times in the last 6 months
          </div>
        </CardFooter>
      </Card>
      ))}
    </div>
  )
}