import { useState, useRef, useEffect } from "react"
import { Send, User, Sparkles } from "lucide-react"
import { Button } from "@/src/components/ui/Button"
import { chatWithHewn } from "@/src/services/geminiService"
import { cn } from "@/src/lib/utils"
import { useGlobalContext } from "@/src/context/GlobalContext"

type Message = {
  role: 'user' | 'model';
  text: string;
}

export default function Coach() {
  const { dailyLog, profile, user } = useGlobalContext()
  
  const initialMessage = user 
    ? `Salaam ${profile?.name || user.displayName || ''}! I'm Hewn, your personal nutrition coach. I see you've planned ${dailyLog.totals.calories} kcal today. How can I help you?`
    : "Salaam! I'm Hewn, your personal nutrition coach. How can I help you today?";

  const [query, setQuery] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize messages only once or when initialMessage changes
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: 'model', text: initialMessage }])
    }
  }, [initialMessage, messages.length])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading) return

    const userMsg = query.trim()
    setQuery("")
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    
    // Convert to history format (ignoring UI-only keys if we had them)
    // Send full history for context retention
    const history = messages.map(m => ({ role: m.role, text: m.text }));
    
    setLoading(true)
    
    const dailyContext = `
      User Info - Name: ${profile?.name || 'Unknown'}, Age: ${profile?.age || 'Unknown'}, Weight: ${profile?.weight || 'Unknown'}kg 
      User Goals: ${profile?.goals || 'General health'}
      Logged today (planned meals): ${dailyLog.meals.map(m => m.name).join(', ')}
      Total Macros today: ${dailyLog.totals.calories} kcal, ${dailyLog.totals.protein}g protein, ${dailyLog.totals.carbs}g carbs, ${dailyLog.totals.fats}g fats.
    `;
    
    try {
      const response = await chatWithHewn(history, userMsg, dailyContext)
      if (response) {
        setMessages(prev => [...prev, { role: 'model', text: response }])
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I had trouble connecting to my brain right now. Can you try again?" }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] flex-col animate-in fade-in duration-500">
      <div className="mb-4">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">AI Coach</h1>
        <p className="text-sm text-stone-500">Ask anything in English or Roman Urdu.</p>
      </div>

      <div className="flex-1 overflow-y-auto rounded-3xl border border-stone-200 bg-white p-4 shadow-sm pb-24 relative flex flex-col">
        <div className="space-y-6 flex-1 overflow-y-auto pr-2 pb-4">
          
          {messages.map((msg, index) => (
            <div key={index} className={cn("flex gap-4", msg.role === 'user' ? "flex-row-reverse" : "")}>
              <div className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white", 
                msg.role === 'user' ? "bg-stone-800" : "bg-brand-100 text-brand-600"
              )}>
                {msg.role === 'user' ? <User className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              </div>
              <div className={cn(
                "rounded-2xl px-5 py-4 text-sm shadow-sm space-y-3 leading-relaxed",
                msg.role === 'user' 
                  ? "rounded-tr-none bg-stone-900 text-white" 
                  : "rounded-tl-none border border-stone-100 bg-stone-50 text-stone-800 whitespace-pre-wrap"
              )}>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="rounded-2xl rounded-tl-none border border-stone-100 bg-stone-50 px-5 py-4 shadow-sm flex items-center justify-center">
                <Sparkles className="h-5 w-5 animate-spin text-brand-500" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md pt-2">
          <form className="relative flex items-center shadow-lg rounded-full" onSubmit={handleSubmit}>
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loading}
              placeholder="Ask Hewn to review your macros..." 
              className="w-full rounded-full border border-stone-200 bg-white py-3.5 pl-6 pr-14 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:opacity-50"
            />
            <Button size="icon" type="submit" disabled={loading || !query.trim()} className="absolute right-1.5 h-10 w-10 rounded-full bg-stone-900 hover:bg-stone-800 text-white">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
