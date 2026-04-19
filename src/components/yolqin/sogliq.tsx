import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Droplets, Dumbbell, Zap, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Sogliq() {
  const [water, setWater] = useState(3)
  const [exercises, setExercises] = useState([
    { id: 1, text: "Ertalabki badantarbiya", done: true },
    { id: 2, text: "15 daqiqa ko'z mashqlari", done: false },
    { id: 3, text: "30 daqiqa piyoda yurish", done: false },
  ])

  const toggleExercise = (id: number) => {
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, done: !ex.done } : ex))
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Zap className="text-primary" /> Sog'lom Hayot
        </h2>
        <p className="text-muted-foreground">Sog'lom tanda — sifatli bilim.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6 text-center">
            <p className="text-xs text-muted-foreground uppercase mb-2">Kunlik Streak</p>
            <p className="text-3xl font-bold text-primary">5 kun</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6 text-center">
            <p className="text-xs text-muted-foreground uppercase mb-2">XP Bonus</p>
            <p className="text-3xl font-bold text-primary">+150</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Droplets className="h-5 w-5 text-blue-500" /> Suv ichish
          </CardTitle>
          <Badge variant="outline" className="border-blue-500/30 text-blue-500">
            {water}/8 stakan
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 justify-center py-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Button
                key={i}
                variant="outline"
                size="icon"
                onClick={() => setWater(i + 1)}
                className={cn(
                  "h-10 w-10 rounded-full border-2 transition-all",
                  i < water 
                    ? "bg-blue-500/20 border-blue-500 text-blue-500" 
                    : "bg-secondary border-border text-muted-foreground"
                )}
              >
                <Droplets className="h-5 w-5" />
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-green-500" /> Jismoniy mashqlar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {exercises.map(ex => (
            <div key={ex.id} className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50 border border-border">
              <Checkbox 
                id={`ex-${ex.id}`} 
                checked={ex.done} 
                onCheckedChange={() => toggleExercise(ex.id)}
                className="border-primary data-[state=checked]:bg-primary"
              />
              <label 
                htmlFor={`ex-${ex.id}`}
                className={cn(
                  "text-sm font-medium leading-none cursor-pointer",
                  ex.done ? "text-muted-foreground line-through" : "text-white"
                )}
              >
                {ex.text}
              </label>
              {ex.done && <CheckCircle2 className="h-4 w-4 text-green-500 ml-auto" />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
