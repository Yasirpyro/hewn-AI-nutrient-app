import * as React from "react"
import { cn } from "@/src/lib/utils"
import { NavLink } from "react-router-dom"
import { Home, Camera, MessageSquare, Trophy, User } from "lucide-react"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-0">
        <div className="mx-auto max-w-5xl p-4 md:p-8">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  )
}

function Sidebar() {
  const links = [
    { name: "Plan", path: "/", icon: Home },
    { name: "Snap", path: "/snap", icon: Camera },
    { name: "Coach", path: "/coach", icon: MessageSquare },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
  ]

  return (
    <aside className="hidden w-64 flex-col border-r border-stone-200 bg-white p-6 md:flex">
      <div className="mb-10 flex items-center gap-2 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
          <span className="font-bold">H</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-stone-900">Hewn</span>
      </div>
      
      <nav className="flex flex-1 flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-brand-50 text-brand-900 shadow-sm"
                  : "text-stone-500 hover:bg-stone-50 hover:text-stone-900"
              )
            }
          >
            <link.icon className="h-5 w-5" />
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6">
        <NavLink
            to="/profile"
            className={({ isActive }) =>
              cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-stone-100 text-stone-900 shadow-sm"
                  : "text-stone-500 hover:bg-stone-50 hover:text-stone-900"
              )
            }
          >
           <div className="h-8 w-8 overflow-hidden rounded-full bg-stone-200 flex items-center justify-center">
             <User className="h-4 w-4 text-stone-600" />
           </div>
           Profile
        </NavLink>
      </div>
    </aside>
  )
}

function MobileNav() {
  const links = [
    { name: "Plan", path: "/", icon: Home },
    { name: "Snap", path: "/snap", icon: Camera },
    { name: "Coach", path: "/coach", icon: MessageSquare },
    { name: "Rank", path: "/leaderboard", icon: Trophy },
    { name: "Profile", path: "/profile", icon: User },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-stone-200 bg-white/80 pb-safe pt-2 backdrop-blur-md md:hidden px-2">
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center gap-1 rounded-lg min-w-[50px] py-1 transition-all duration-200 mb-2",
              isActive ? "text-brand-600" : "text-stone-400 hover:text-stone-900"
            )
          }
        >
          {({ isActive }) => (
            <>
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-full transition-all", isActive ? "bg-brand-50" : "bg-transparent")}>
                <link.icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-medium">{link.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  )
}
