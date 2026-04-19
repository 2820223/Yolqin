import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Timer, Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react"
import { toast } from "sonner"

export default function Fokus() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      if (interval) clearInterval(interval)
      handleComplete()
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft])

  const handleComplete = () => {
    setIsActive(false)
    if (!isBreak) {
      setSessions(prev => prev + 1)
      toast.success("Ajoyib! Ish sessiyasi yakunlandi. Endi dam oling.")
      setTimeLeft(5 * 60)
      setIsBreak(true)
    } else {
      toast.info("Tanaffus tugadi. Ishga qaytamiz!")
      setTimeLeft(25 * 60)
      setIsBreak(false)
    }
  }

  const toggleTimer = () => setIsActive(!isActive)

  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(isBreak ? 5 * 60 : 25 * 60)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Timer className="text-primary" /> Fokus Rejimi
        </h2>
        <p className="text-muted-foreground">Diqqatni jamlang va samarali ishlang.</p>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <CardContent className="pt-10 pb-10 flex flex-col items-center">
          <div className="relative h-64 w-64 flex items-center justify-center">
            {/* Simple circular background */}
            <svg className="absolute inset-0 h-full w-full -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-secondary"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={753.98}
                strokeDashoffset={753.98 * (1 - timeLeft / (isBreak ? 5 * 60 : 25 * 60))}
                className="text-primary transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="text-center z-10">
              <span className="text-6xl font-bold font-mono text-white">
                {formatTime(timeLeft)}
              </span>
              <p className="text-primary font-medium mt-2 flex items-center justify-center gap-2">
                {isBreak ? <><Coffee className="h-4 w-4" /> Tanaffus</> : <><Brain className="h-4 w-4" /> Ish vaqti</>}
              </p>
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <Button 
              onClick={toggleTimer} 
              size="lg"
              className="h-14 w-14 rounded-full bg-primary text-white hover:bg-primary/90"
            >
              {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <Button 
              onClick={resetTimer} 
              variant="outline"
              size="lg"
              className="h-14 w-14 rounded-full border-border text-muted-foreground"
            >
              <RotateCcw className="h-6 w-6" />
            </Button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Sessiyalar</p>
            <p className="text-2xl font-bold text-white">{sessions} / 4</p>
          </div>
        </CardContent>
      </Card>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
        <p className="text-sm text-primary text-center italic">
          "Muvaffaqiyat — bu har kuni takrorlanadigan kichik harakatlar yig'indisidir."
        </p>
      </div>
    </div>
  )
}
