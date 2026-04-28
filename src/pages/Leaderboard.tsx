import { useState, useEffect } from "react"
import { Trophy, Medal, Star, Flame, Loader2, Sparkles, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/Card"
import { Button } from "@/src/components/ui/Button"

export default function Leaderboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate network delay for loading state
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const leaders = [
    { rank: 1, name: "Ali Khan", snaps: 142, streak: 32, avatar: "https://i.pravatar.cc/150?u=ali" },
    { rank: 2, name: "Sara Ahmed", snaps: 138, streak: 28, avatar: "https://i.pravatar.cc/150?u=sara" },
    { rank: 3, name: "Usman Tariq", snaps: 135, streak: 25, avatar: "https://i.pravatar.cc/150?u=usman" },
    { rank: 4, name: "Zara Sheikh", snaps: 120, streak: 12, avatar: "https://i.pravatar.cc/150?u=zara" },
    { rank: 5, name: "Bilal Q.", snaps: 110, streak: 15, avatar: "https://i.pravatar.cc/150?u=bilal" },
    { rank: 6, name: "Fatima J.", snaps: 98, streak: 8, avatar: "https://i.pravatar.cc/150?u=fatima" },
    { rank: 7, name: "You", snaps: 95, streak: 14, isMe: true, avatar: "https://i.pravatar.cc/150?u=you" },
    { rank: 8, name: "Omar H.", snaps: 92, streak: 5, avatar: "https://i.pravatar.cc/150?u=omar" },
    { rank: 9, name: "Nadia M.", snaps: 84, streak: 3, avatar: "https://i.pravatar.cc/150?u=nadia" },
    { rank: 10, name: "Raza A.", snaps: 79, streak: 2, avatar: "https://i.pravatar.cc/150?u=raza" },
  ]

  if (loading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
        <p className="text-sm font-medium text-stone-500 animate-pulse">Loading rankings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 mb-1">Rankings</h1>
          <p className="text-stone-500 text-sm">Top snappers win monthly rewards.</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 shadow-sm">
          <Trophy className="h-6 w-6" />
        </div>
      </div>

      <Card className="bg-gradient-to-br from-brand-600 to-brand-800 text-white overflow-hidden border-none shadow-xl relative isolate">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        <CardContent className="p-6 sm:p-8 relative">
          <div className="relative z-10 sm:w-3/4">
            <div className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md border border-white/10 mb-3 shadow-inner">
              <Sparkles className="w-3 h-3 inline mr-1" /> End of Month Reward
            </div>
            <h3 className="text-2xl font-bold mb-2">Hewn Swag Kit</h3>
            <p className="text-indigo-100 text-sm mb-6 leading-relaxed max-w-sm">
              The top 10 users with the most meal snaps this month will receive an exclusive Hewn merchandise kit delivered to their door!
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Time remaining:</span>
              <span className="font-mono text-lg font-bold bg-black/20 px-3 py-1 rounded-lg">12d : 14h : 22m</span>
            </div>
          </div>
          <Star className="absolute -right-10 -bottom-10 h-48 w-48 text-brand-400 opacity-20 rotate-12" />
        </CardContent>
      </Card>

      <Card className="border-stone-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-stone-50/50 border-b border-stone-100 py-4">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
             Top Snappers <span className="text-xs font-normal text-stone-400">Pakistan</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-stone-100">
            {leaders.map((user) => (
              <div 
                key={user.rank} 
                className={`flex items-center justify-between p-4 transition-colors ${
                  user.isMe ? "bg-brand-50 relative z-10 font-medium" : "hover:bg-stone-50"
                }`}
              >
                {user.isMe && (
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500 rounded-r-full"></div>
                )}
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className={`flex shrink-0 h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full font-bold text-sm sm:text-base ${
                    user.rank === 1 ? "bg-amber-100 text-amber-700 shadow-sm border border-amber-200" :
                    user.rank === 2 ? "bg-stone-200 text-stone-700 shadow-sm border border-stone-300" :
                    user.rank === 3 ? "bg-orange-100 text-orange-800 shadow-sm border border-orange-200" :
                    "bg-stone-100 text-stone-500"
                  }`}>
                    {user.rank}
                  </div>
                  
                  <img src={user.avatar} alt={user.name} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white shadow-sm object-cover" />
                  
                  <div className="flex flex-col truncate">
                    <p className={`font-semibold text-sm sm:text-base truncate ${user.isMe ? "text-brand-700" : "text-stone-900"}`}>
                      {user.name} {user.isMe && "(You)"}
                    </p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <p className="text-xs text-stone-500 flex items-center gap-1 font-medium">
                        <CameraIcon className="h-3.5 w-3.5 text-stone-400" /> {user.snaps}
                      </p>
                      <p className="text-xs text-stone-500 flex items-center gap-1 font-medium">
                        <Flame className={`h-3.5 w-3.5 ${user.streak > 10 ? 'text-orange-500' : 'text-stone-400'}`} /> {user.streak}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="pl-3 sm:pl-4">
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 rounded-full hover:bg-stone-200">
                     <ChevronRight className="h-4 w-4" />
                   </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Sticky footer for current user if they are lower down - demo purposes just shows it statically here at bottom for now */}
      <div className="fixed bottom-[70px] md:bottom-6 left-4 right-4 md:left-[280px] md:max-w-4xl mx-auto md:right-8 bg-stone-900 text-white rounded-2xl p-4 shadow-2xl flex items-center justify-between border border-stone-700 z-40 transform translate-y-0 transition-transform">
         <div className="flex items-center gap-3">
             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 font-bold text-stone-300 border border-stone-700">
                7
             </div>
             <div>
                <p className="font-semibold text-sm">Keep going!</p>
                 <p className="text-xs text-stone-400">3 snaps away from Rank 6</p>
             </div>
         </div>
         <Button className="bg-white text-stone-900 hover:bg-stone-200 h-9 rounded-full px-4 text-xs font-bold">
            Snap Now
         </Button>
      </div>
    </div>
  )
}

function CameraIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  )
}

