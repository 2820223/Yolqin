import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Play, BarChart, Youtube, MonitorPlay, GraduationCap } from "lucide-react"
import { useQuery } from "convex/react"
import { api } from "@convex/api"

const courses = [
  {
    id: 1,
    name: "Ustoz AI",
    description: "Sun'iy intellekt va dasturlash asoslari",
    platform: "Video darslar",
    level: "Boshlang'ich",
    path: "dasturchi",
    link: "https://www.youtube.com"
  },
  {
    id: 2,
    name: "Mohirdev",
    description: "Python va Web dasturlash bo'yicha bepul darslar",
    platform: "Mohirdev",
    level: "O'rta",
    path: "dasturchi",
    link: "https://mohirdev.uz"
  },
  {
    id: 3,
    name: "Ibrat Farzandlari",
    description: "IT sohasi uchun maxsus Ingliz tili",
    platform: "YouTube",
    level: "Boshlang'ich",
    path: "dasturchi",
    link: "https://www.youtube.com/@ibratfarzandlari"
  },
  {
    id: 4,
    name: "Najot Ta'lim",
    description: "Grafik dizayn va SMM bo'yicha bepul darslar",
    platform: "YouTube",
    level: "Boshlang'ich",
    path: "dizayner",
    link: "https://www.youtube.com/@najottalim"
  },
  {
    id: 5,
    name: "Ibrat Farzandlari",
    description: "Kreativ fikrlash va dizayn asoslari",
    platform: "YouTube",
    level: "Boshlang'ich",
    path: "dizayner",
    link: "https://www.youtube.com/@ibratfarzandlari"
  },
  {
    id: 6,
    name: "Tezkor Figma",
    description: "UI/UX dizayn bo'yicha o'zbek tilidagi qisqa darslar",
    platform: "YouTube",
    level: "O'rta",
    path: "dizayner",
    link: "https://www.youtube.com"
  },
  {
    id: 7,
    name: "MFaktor",
    description: "O'zbekiston biznes muhiti, tadbirkorlar bilan intervyular",
    platform: "YouTube",
    level: "Barcha uchun",
    path: "tadbirkor",
    link: "https://www.youtube.com/@MFaktorUz"
  },
  {
    id: 8,
    name: "Osmondagi Bolalar",
    description: "Muvaffaqiyatli insonlar tajribasi va motivatsiya",
    platform: "YouTube",
    level: "Barcha uchun",
    path: "tadbirkor",
    link: "https://www.youtube.com/@OsmondagiBolalar"
  },
  {
    id: 9,
    name: "Ibrat Farzandlari",
    description: "Moliyaviy savodxonlik va biznes asoslari",
    platform: "YouTube",
    level: "Boshlang'ich",
    path: "tadbirkor",
    link: "https://www.youtube.com/@ibratfarzandlari"
  }
]

export default function Akademiya() {
  const user = useQuery(api.users.current)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    if (user?.profile?.path) {
      const userPath = user.profile.path.toLowerCase()
      if (["dasturchi", "dizayner", "tadbirkor"].includes(userPath)) {
        setFilter(userPath)
      }
    }
  }, [user])

  const filteredCourses = filter === "all" 
    ? courses 
    : courses.filter(c => c.path === filter)

  const getPlatformIcon = (platform: string) => {
    if (platform === "YouTube") return <Youtube className="h-3 w-3" />
    if (platform === "Mohirdev") return <GraduationCap className="h-3 w-3" />
    return <MonitorPlay className="h-3 w-3" />
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <BookOpen className="text-primary" /> Akademiya
        </h2>
        <p className="text-muted-foreground">O'zingizga mos o'zbek tilidagi kurslarni tanlang.</p>
      </div>

      <Tabs value={filter} className="w-full" onValueChange={setFilter}>
        <TabsList className="grid w-full grid-cols-4 bg-secondary">
          <TabsTrigger value="all">Barchasi</TabsTrigger>
          <TabsTrigger value="dasturchi">Dasturchi</TabsTrigger>
          <TabsTrigger value="dizayner">Dizayner</TabsTrigger>
          <TabsTrigger value="tadbirkor">Tadbirkor</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-4">
        {filteredCourses.map(course => (
          <Card key={course.id} className="bg-card border-border overflow-hidden group">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 flex items-center gap-1.5">
                  {getPlatformIcon(course.platform)}
                  {course.platform}
                </Badge>
                <Badge variant="secondary" className="bg-secondary text-xs">
                  {course.level}
                </Badge>
              </div>
              <CardTitle className="text-lg mt-2 group-hover:text-primary transition-colors">
                {course.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <p className="text-sm text-muted-foreground mb-3">
                {course.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground/80">
                <div className="flex items-center gap-1">
                  <BarChart className="h-3 w-3" /> {course.level}
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Button asChild className="w-full bg-secondary text-white hover:bg-primary hover:text-white border-none transition-all duration-300">
                <a href={course.link} target="_blank" rel="noreferrer">
                  Darsni ko'rish <Play className="ml-2 h-4 w-4 fill-current" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
