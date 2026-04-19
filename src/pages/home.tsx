import { useState } from "react"
import { 
  User, 
  Compass, 
  BookOpen, 
  Timer, 
  Droplets, 
  ShoppingBag, 
  Trophy, 
  MapPin,
  Flame
} from "lucide-react"
import { cn } from "@/lib/utils"

// Components
import Profil from "@/components/yolqin/profil"
import Navigator from "@/components/yolqin/navigator"
import Akademiya from "@/components/yolqin/akademiya"
import Fokus from "@/components/yolqin/fokus"
import Sogliq from "@/components/yolqin/sogliq"
import Bozor from "@/components/yolqin/bozor"
import Reyting from "@/components/yolqin/reyting"
import Resurslar from "@/components/yolqin/resurslar"

const tabs = [
  { id: "profil", label: "Profil", icon: User, component: Profil },
  { id: "navigator", label: "Navigator", icon: Compass, component: Navigator },
  { id: "akademiya", label: "Akademiya", icon: BookOpen, component: Akademiya },
  { id: "fokus", label: "Fokus", icon: Timer, component: Fokus },
  { id: "sogliq", label: "Sog'liq", icon: Droplets, component: Sogliq },
  { id: "bozor", label: "Bozor", icon: ShoppingBag, component: Bozor },
  { id: "reyting", label: "Reyting", icon: Trophy, component: Reyting },
  { id: "resurslar", label: "Resurslar", icon: MapPin, component: Resurslar },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("profil")

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || Profil

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,140,0,0.4)]">
            <Flame className="h-5 w-5 text-white fill-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">Yolqin</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-secondary px-3 py-1 rounded-full flex items-center gap-1.5 border border-border">
            <Flame className="h-3.5 w-3.5 text-primary fill-primary" />
            <span className="text-sm font-bold">1250 XP</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 max-w-md mx-auto w-full">
        <ActiveComponent />
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 z-50 bg-[#1E1E1E] border-t border-border px-1 pb-safe">
        <div className="flex items-center justify-between max-w-md mx-auto h-16 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 min-w-[60px] h-full transition-all duration-200 relative",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-white"
                )}
              >
                <Icon className={cn("h-5 w-5 mb-1 transition-transform", isActive && "scale-110")} />
                <span className="text-[10px] font-medium">{tab.label}</span>
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-b-full shadow-[0_0_10px_rgba(255,140,0,0.6)]" />
                )}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
