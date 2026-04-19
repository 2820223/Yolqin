import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export function AuthForm() {
  const { signIn } = useAuthActions();
  const [step, setStep] = useState<"signIn" | "signUp">("signIn");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    
    try {
      if (step === "signIn") {
        await signIn("password", formData);
      } else {
        await signIn("password", formData);
      }
      toast.success(step === "signIn" ? "Xush kelibsiz!" : "Ro'yxatdan o'tdingiz!");
    } catch (error) {
      console.error(error);
      toast.error("Noto'g'ri email yoki parol");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[400px] p-4">
      <Card className="w-full max-w-md bg-zinc-900/50 border-zinc-800 backdrop-blur-xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center text-white">
            {step === "signIn" ? "Tizimga kirish" : "Ro'yxatdan o'tish"}
          </CardTitle>
          <CardDescription className="text-center text-zinc-400">
            {step === "signIn" 
              ? "Davom etish uchun hisobingizga kiring" 
              : "Yangi hisob yarating va o'z yo'lingizni boshlang"}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {step === "signUp" && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-zinc-300">Ism</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ismingizni kiriting"
                  required
                  className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500 focus:ring-amber-500/20 focus:border-amber-500/50"
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="example@mail.com"
                required
                className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500 focus:ring-amber-500/20 focus:border-amber-500/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300">Parol</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500 focus:ring-amber-500/20 focus:border-amber-500/50"
              />
            </div>
            <input name="flow" value={step} type="hidden" />
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold transition-all duration-200"
              disabled={loading}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {step === "signIn" ? "Kirish" : "Ro'yxatdan o'tish"}
            </Button>
            <button
              type="button"
              onClick={() => setStep(step === "signIn" ? "signUp" : "signIn")}
              className="text-sm text-zinc-400 hover:text-amber-500 transition-colors"
            >
              {step === "signIn" 
                ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" 
                : "Hisobingiz bormi? Tizimga kiring"}
            </button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
