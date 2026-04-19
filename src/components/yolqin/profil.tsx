import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Flame, Award, LogOut, Loader2, Compass } from "lucide-react"
import { useQuery, useMutation, useConvexAuth } from "convex/react"
import { api } from "@convex/api"
import { useAuthActions } from "@convex-dev/auth/react"
import { AuthForm } from "./auth-form"
import { toast } from "sonner"

export default function Profil() {
  const { isAuthenticated, isLoading } = useConvexAuth()
  const { signOut } = useAuthActions()
  const user = useQuery(api.users.current)
  const ensureProfile = useMutation(api.users.ensureProfile)

  useEffect(() => {
    if (isAuthenticated && user && !user.profile) {
      ensureProfile().catch(console.error)
    }
  }, [isAuthenticated, user, ensureProfile])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AuthForm />
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Profil</h2>
        <Button variant="ghost" size="icon" onClick={() => {
          signOut()
          toast.success("Tizimdan chiqildi")
        }}>
          <LogOut className="h-5 w-5 text-muted-foreground hover:text-red-500 transition-colors" />
        </Button>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary overflow-hidden">
               {user.image ? (
                 <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
               ) : (
                 <User className="h-10 w-10 text-primary" />
               )}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{user.name || "Foydalanuvchi"}</h3>
              <p className="text-muted-foreground text-sm">{user.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="border-primary text-primary flex items-center gap-1">
                  <Flame className="h-3 w-3" /> {user.profile?.xp || 0} XP
                </Badge>
                <Badge variant="outline" className="border-primary text-primary flex items-center gap-1">
                  <Award className="h-3 w-3" /> Level {user.profile?.level || 1}
                </Badge>
                {user.profile?.path && (
                  <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border-amber-500/20 flex items-center gap-1">
                    <Compass className="h-3 w-3" /> {user.profile.path}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Statistika</h4>
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-secondary/50 border-border p-4 flex flex-col items-center justify-center text-center">
             <Flame className="h-8 w-8 text-orange-500 mb-2" />
             <span className="text-2xl font-bold text-white">{user.profile?.xp || 0}</span>
             <span className="text-xs text-muted-foreground">Umumiy XP</span>
          </Card>
          <Card className="bg-secondary/50 border-border p-4 flex flex-col items-center justify-center text-center">
             <Award className="h-8 w-8 text-yellow-500 mb-2" />
             <span className="text-2xl font-bold text-white">{user.profile?.level || 1}</span>
             <span className="text-xs text-muted-foreground">Daraja</span>
          </Card>
        </div>
      </div>
      
      <div className="pt-4">
        <Button 
          variant="outline" 
          className="w-full border-red-500/50 text-red-500 hover:bg-red-500/10"
          onClick={() => {
            signOut()
            toast.success("Tizimdan chiqildi")
          }}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Tizimdan chiqish
        </Button>
      </div>
    </div>
  )
}
