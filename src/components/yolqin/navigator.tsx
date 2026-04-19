import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Compass, CheckCircle2, RefreshCw } from "lucide-react"
import { useMutation, useConvexAuth } from "convex/react"
import { api } from "@convex/api"
import { toast } from "sonner"

const questions = [
  { id: 1, q: "Mantiqiy jumboqlarni yechishni yoqtirasizmi?", cat: "tech" },
  { id: 2, q: "Rasm chizish yoki dizayn yaratish sizga zavq beradimi?", cat: "art" },
  { id: 3, q: "Odamlar bilan muloqot qilish va jamoani boshqarish yoqadimi?", cat: "business" },
  { id: 4, q: "Kompyuterda kod yozish qiziqarli bo'ladimi?", cat: "tech" },
  { id: 5, q: "Ijodiy loyihalar ustida ishlashni yoqtirasizmi?", cat: "art" },
  { id: 6, q: "Yangi biznes g'oyalar haqida o'ylash sizga yoqadimi?", cat: "business" },
  { id: 7, q: "Matematika va algoritmlar bilan ishlash qiziqmi?", cat: "tech" },
  { id: 8, q: "Ranglar va kompozitsiya bilan ishlashni yoqtirasizmi?", cat: "art" },
  { id: 9, q: "Sotuv va marketing sohasiga qiziqasizmi?", cat: "business" },
  { id: 10, q: "Murakkab tizimlarni qanday ishlashini tushunishni xohlaysizmi?", cat: "tech" },
  { id: 11, q: "Video montaj yoki animatsiya yaratish qiziqmi?", cat: "art" },
  { id: 12, q: "Loyiha boshqaruvchisi bo'lishni xohlaysizmi?", cat: "business" },
  { id: 13, q: "Mobil ilovalar qanday yaratilishini bilishni istaysizmi?", cat: "tech" },
  { id: 14, q: "Interyer dizayni yoki kiyim dizayni yoqadimi?", cat: "art" },
  { id: 15, q: "O'z shaxsiy brendingizni yaratishni xohlaysizmi?", cat: "business" },
]

export default function Navigator() {
  const [currentStep, setCurrentStep] = useState(0)
  const [scores, setScores] = useState({ tech: 0, art: 0, business: 0 })
  const [finished, setFinished] = useState(false)
  const { isAuthenticated } = useConvexAuth()
  const updateProfile = useMutation(api.users.updateProfile)

  const getResultForScores = (s: typeof scores) => {
    const { tech, art, business } = s
    if (tech >= art && tech >= business) return { title: "Dasturchi", desc: "Siz mantiqiy va texnik sohalarda kuchlisiz." }
    if (art >= tech && art >= business) return { title: "Dizayner", desc: "Sizda ijodiy qobiliyat va estetik did yuqori." }
    return { title: "Tadbirkor", desc: "Sizda yetakchilik va biznes instinkti rivojlangan." }
  }

  const handleAnswer = async (points: number) => {
    const cat = questions[currentStep].cat as keyof typeof scores
    const newScores = { ...scores, [cat]: scores[cat] + points }
    setScores(newScores)
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      setFinished(true)
      if (isAuthenticated) {
        const result = getResultForScores(newScores)
        try {
          await updateProfile({ path: result.title })
          toast.success("Natija profilingizga saqlandi!")
        } catch (error) {
          console.error(error)
        }
      }
    }
  }

  const reset = () => {
    setCurrentStep(0)
    setScores({ tech: 0, art: 0, business: 0 })
    setFinished(false)
  }

  if (finished) {
    const result = getResultForScores(scores)
    return (
      <div className="space-y-6 pb-20">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Compass className="text-primary" /> Test Natijasi
        </h2>
        <Card className="bg-card border-primary/50 border-2">
          <CardContent className="pt-10 pb-10 text-center space-y-4">
            <div className="mx-auto h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-3xl font-bold text-primary">{result.title}</h3>
            <p className="text-muted-foreground text-lg">{result.desc}</p>
            <Button onClick={reset} variant="outline" className="mt-4 border-primary text-primary hover:bg-primary/10">
              <RefreshCw className="mr-2 h-4 w-4" /> Qayta topshirish
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const progress = ((currentStep + 1) / questions.length) * 100

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Yo'lingizni toping</h2>
        <p className="text-muted-foreground">15 ta savolga javob bering va o'z sohangizni aniqlang.</p>
      </div>

      <Progress value={progress} className="h-2 bg-secondary" />
      <p className="text-right text-xs text-muted-foreground">{currentStep + 1} / {questions.length}</p>

      <Card className="bg-card border-border min-h-[200px] flex flex-col justify-center">
        <CardHeader>
          <CardTitle className="text-xl text-center leading-relaxed">
            {questions[currentStep].q}
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid gap-3">
        <Button 
          onClick={() => handleAnswer(2)}
          className="h-14 text-lg bg-primary text-white hover:bg-primary/90"
        >
          Ha
        </Button>
        <Button 
          onClick={() => handleAnswer(0)}
          variant="secondary"
          className="h-14 text-lg bg-secondary text-white hover:bg-secondary/80"
        >
          Yo'q
        </Button>
        <Button 
          onClick={() => handleAnswer(1)}
          variant="ghost"
          className="h-14 text-lg text-muted-foreground"
        >
          Bilmayman
        </Button>
      </div>
    </div>
  )
}
