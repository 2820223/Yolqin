import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Trophy, Flame, User } from "lucide-react"
import { cn } from "@/lib/utils"

const leaderboard = [
  { id: 1, name: "Jasur Jumaboyev", xp: 4500, me: false },
  { id: 2, name: "Madina Aliyeva", xp: 4200, me: false },
  { id: 3, name: "Sardor Komilov", xp: 3950, me: false },
  { id: 4, name: "Dilnoza Hakimova", xp: 3700, me: false },
  { id: 5, name: "Temur Ismoilov", xp: 3500, me: false },
  { id: 6, name: "Nigora Rustamova", xp: 3200, me: false },
  { id: 7, name: "Azizbek", xp: 1250, me: true },
  { id: 8, name: "Bekzod Rahmonov", xp: 1100, me: false },
  { id: 9, name: "Malika Toshmatova", xp: 950, me: false },
  { id: 10, name: "Rustam Karimov", xp: 800, me: false },
]

export default function Reyting() {
  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Trophy className="text-primary" /> Reyting
        </h2>
        <p className="text-muted-foreground">Eng yaxshi o'quvchilar ro'yxati.</p>
      </div>

      <Tabs defaultValue="weekly" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger value="weekly">Haftalik</TabsTrigger>
          <TabsTrigger value="monthly">Oylik</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-3">
        {leaderboard.map((student, index) => (
          <Card 
            key={student.id} 
            className={cn(
              "bg-card border-border transition-all",
              student.me && "border-primary ring-1 ring-primary/50"
            )}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex items-center justify-center h-8 w-8 rounded-full font-bold text-sm">
                {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : index + 1}
              </div>
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-white text-sm">
                  {student.name} {student.me && <Badge variant="outline" className="ml-2 text-[10px] h-4 border-primary text-primary">Siz</Badge>}
                </h4>
              </div>
              <div className="flex items-center gap-1 text-primary font-bold">
                <Flame className="h-4 w-4" /> {student.xp}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
