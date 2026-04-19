import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, ExternalLink, Globe, BookOpen, GraduationCap, Layout } from "lucide-react"
import { cn } from "@/lib/utils"

const resources = [
  {
    id: 1,
    name: "roadmap.sh",
    description: "Dasturlash yo'nalishlari bo'yicha batafsil xaritalar va o'rganish tartibi.",
    category: "Yo'riqnoma",
    link: "https://roadmap.sh",
    icon: <Globe className="h-4 w-4" />
  },
  {
    id: 2,
    name: "Humblebee.ai Roadmap",
    description: "Sun'iy intellekt va Data Science sohasini o'rganish bo'yicha mukammal yo'riqnoma.",
    category: "Yo'riqnoma",
    link: "https://roadmap.humblebee.ai",
    icon: <Globe className="h-4 w-4" />
  },
  {
    id: 3,
    name: "Stanford University (YouTube)",
    description: "Mashinali o'rganish (ML), Biologiya va boshqa ko'plab fanlar bo'yicha bepul darslar.",
    category: "Universitet",
    link: "https://www.youtube.com/@stanford",
    icon: <GraduationCap className="h-4 w-4" />
  },
  {
    id: 4,
    name: "DataCamp",
    description: "Ma'lumotlar tahlili va Python bo'yicha interaktiv, amaliy darslar platformasi.",
    category: "Platforma",
    link: "https://www.datacamp.com",
    icon: <Layout className="h-4 w-4" />
  },
  {
    id: 5,
    name: "freeCodeCamp",
    description: "Dasturlash bo'yicha bepul sertifikatlar, loyihalar va keng qamrovli kurslar.",
    category: "Platforma",
    link: "https://www.freecodecamp.org",
    icon: <Layout className="h-4 w-4" />
  },
  {
    id: 6,
    name: "MIT OpenCourseWare",
    description: "MIT universiteti tomonidan taqdim etilgan kompyuter fanlari va matematika ochiq darslari.",
    category: "Universitet",
    link: "https://ocw.mit.edu",
    icon: <GraduationCap className="h-4 w-4" />
  },
  {
    id: 7,
    name: "Kaggle",
    description: "Sun'iy intellekt bo'yicha amaliyot, ma'lumotlar to'plami va global musobaqalar.",
    category: "Platforma",
    link: "https://www.kaggle.com",
    icon: <Layout className="h-4 w-4" />
  }
]

const categoryColors: Record<string, string> = {
  "Yo'riqnoma": "border-blue-500/30 text-blue-400 bg-blue-500/5",
  "Universitet": "border-purple-500/30 text-purple-400 bg-purple-500/5",
  "Platforma": "border-emerald-500/30 text-emerald-400 bg-emerald-500/5"
}

export default function Resurslar() {
  const [search, setSearch] = useState("")

  const filtered = resources.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) || 
    r.description.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <BookOpen className="text-primary" /> Global Resurslar
        </h2>
        <p className="text-muted-foreground">O'rganish va rivojlanish uchun eng yaxshi xalqaro platformalar.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Resurs nomi yoki tavsifi..." 
          className="pl-10 bg-secondary border-border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {filtered.map(res => (
          <Card key={res.id} className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant="outline" className={cn("flex items-center gap-1", categoryColors[res.category])}>
                  {res.icon}
                  {res.category}
                </Badge>
              </div>
              <CardTitle className="text-xl mt-2 group-hover:text-primary transition-colors">{res.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {res.description}
              </p>
              <Button 
                asChild 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a href={res.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  Tashrif buyurish
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            Hech qanday resurs topilmadi.
          </div>
        )}
      </div>
    </div>
  )
}
