import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Flame, Star } from "lucide-react"
import { toast } from "sonner"
import { useQuery, useMutation, useConvexAuth } from "convex/react"
import { api } from "@convex/api"

const tasks = [
  {
    id: 1,
    title: "Matnni tarjima qiling",
    desc: "Ingliz tilidagi 500 ta so'zdan iborat texnik matnni o'zbek tiliga tarjima qiling.",
    xp: 50,
    diff: "Oson",
    cat: "Til"
  },
  {
    id: 2,
    title: "Logo dizayn qiling",
    desc: "Yangi startap uchun minimalistik uslubda logo yarating.",
    xp: 100,
    diff: "O'rta",
    cat: "Dizayn"
  },
  {
    id: 3,
    title: "Instagram post yarating",
    desc: "IT markaz uchun 3 ta slaydli karusel post tayyorlang.",
    xp: 75,
    diff: "Oson",
    cat: "SMM"
  },
  {
    id: 4,
    title: "Python da kalkulyator yozing",
    desc: "Faqat standart kutubxonalardan foydalanib GUI kalkulyator yarating.",
    xp: 150,
    diff: "Qiyin",
    cat: "Kod"
  },
  {
    id: 5,
    title: "Sayt prototipini chizing",
    desc: "Landing page uchun Figma-da yuqori aniqlikdagi prototip tayyorlang.",
    xp: 120,
    diff: "O'rta",
    cat: "Dizayn"
  }
]

export default function Bozor() {
  const { isAuthenticated } = useConvexAuth()
  const user = useQuery(api.users.current)
  const updateProfile = useMutation(api.users.updateProfile)

  const handleComplete = async (task: typeof tasks[0]) => {
    if (!isAuthenticated || !user) {
      toast.error("Vazifani bajarish uchun tizimga kiring")
      return
    }

    try {
      const currentXp = user.profile?.xp || 0
      const newXp = currentXp + task.xp
      
      // Simple level up logic: every 500 XP is a new level
      const newLevel = Math.floor(newXp / 500) + 1
      
      await updateProfile({ 
        xp: newXp,
        level: newLevel > (user.profile?.level || 1) ? newLevel : user.profile?.level
      })
      
      toast.success(`Vazifa bajarildi! +${task.xp} ball`)
      if (newLevel > (user.profile?.level || 1)) {
        toast.success(`Tabriklaymiz! Siz ${newLevel}-darajaga ko'tarildingiz!`)
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Xatolik yuz berdi")
    }
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShoppingBag className="text-primary" /> Amaliyot Bozori
        </h2>
        <p className="text-muted-foreground">Bilimingizni amalda sinab ko'ring va XP yutib oling.</p>
      </div>

      <div className="grid gap-4">
        {tasks.map(task => (
          <Card key={task.id} className="bg-card border-border border-l-4 border-l-primary">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant="secondary" className="bg-secondary text-xs">
                  {task.cat}
                </Badge>
                <div className="flex items-center gap-1 text-primary font-bold">
                  <Flame className="h-4 w-4" /> {task.xp} XP
                </div>
              </div>
              <CardTitle className="text-lg mt-1">{task.title}</CardTitle>
              <CardDescription className="text-muted-foreground line-clamp-2">
                {task.desc}
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center border-t border-border/50 mt-2 pt-4">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 text-yellow-500" /> {task.diff}
              </div>
              <Button 
                onClick={() => handleComplete(task)}
                size="sm" 
                className="bg-primary text-white hover:bg-primary/90"
              >
                Bajarish
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
