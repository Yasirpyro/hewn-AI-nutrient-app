import { useState, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Camera, RefreshCw, Upload, Sparkles, ArrowRight, X } from "lucide-react"
import { Button } from "@/src/components/ui/Button"
import { Card, CardContent } from "@/src/components/ui/Card"
import { analyzeFoodImageJSON, generateSwapJSON } from "@/src/services/geminiService"
import { MacroBlobs } from "@/src/components/ui/MacroBlobs"
import { useMicroLesson } from "@/src/context/MicroLessonContext"

export default function SnapToSwap() {
  const [image, setImage] = useState<string | null>(null)
  const [loadingStep, setLoadingStep] = useState<"idle" | "analyzing" | "swapping">("idle")
  
  const [foodData, setFoodData] = useState<any | null>(null)
  const [swapData, setSwapData] = useState<any | null>(null)
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { openLesson } = useMicroLesson()

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = async () => {
      const base64String = reader.result as string
      setImage(base64String)
      setFoodData(null)
      setSwapData(null)
      
      // Keep only the base64 part
      const base64Data = base64String.split(',')[1]

      setLoadingStep("analyzing")
      try {
        const analysis = await analyzeFoodImageJSON(base64Data, file.type)
        if (analysis) {
          setFoodData(analysis)
          
          setLoadingStep("swapping")
          const swap = await generateSwapJSON(analysis.name, analysis.macros)
          setSwapData(swap)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoadingStep("idle")
      }
    }
    reader.readAsDataURL(file)
  }

  const handleReset = () => {
    setImage(null)
    setFoodData(null)
    setSwapData(null)
    setLoadingStep("idle")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-2xl mx-auto">
      {!image && (
        <div className="flex flex-col items-center text-center pt-8">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-stone-400 shadow-inner">
            <Camera className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 mb-3">Snap to Swap</h1>
          <p className="text-stone-500 mb-8 max-w-md">
            Photograph any desi meal. Get its macros, PKR cost, and a healthier version that still tastes amazing.
          </p>
          
          <div className="flex w-full max-w-xs flex-col gap-3">
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
            />
            <Button size="lg" className="w-full gap-2" onClick={() => fileInputRef.current?.click()}>
              <Camera className="h-5 w-5" /> Take a Photo
            </Button>
            <Button variant="outline" size="lg" className="w-full gap-2 text-stone-600" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-5 w-5" /> Upload from Gallery
            </Button>
          </div>

          <div className="mt-12 w-full rounded-3xl bg-stone-50 p-6 text-left border border-stone-100 max-w-md">
            <h3 className="text-sm font-semibold text-stone-900 mb-4 flex items-center gap-2">
              <RefreshCw className="h-4 w-4 text-brand-500" /> How it works
            </h3>
            <ul className="space-y-4 text-sm text-stone-600">
              <li className="flex gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-200 text-xs font-semibold text-stone-700">1</span>
                <span>Snap a photo of your Biryani, Nihari, or anything else.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-200 text-xs font-semibold text-stone-700">2</span>
                <span>Hewn’s AI analyzes the ingredients and estimates nutrition.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-200 text-xs font-semibold text-stone-700">3</span>
                <span>Get a personalized, lighter recipe swap tailored for you.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {image && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold tracking-tight text-stone-900">Analysis</h2>
            <Button variant="ghost" size="sm" onClick={handleReset} className="text-stone-500">
              <X className="h-5 w-5 mr-1" /> Reset
            </Button>
          </div>

          <div className="relative rounded-3xl overflow-hidden aspect-video border border-stone-200 shadow-sm bg-stone-100">
            <img src={image} alt="Food analysis" className="w-full h-full object-cover" />
            <AnimatePresence>
              {loadingStep === "analyzing" && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm flex flex-col items-center justify-center text-white"
                >
                  <Sparkles className="h-10 w-10 text-brand-400 mb-4 animate-pulse" />
                  <p className="font-semibold text-lg tracking-tight">Identifying dish...</p>
                  <p className="text-sm opacity-80 mt-1">Estimating macros & cost</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {foodData && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tight">{foodData.name}</h3>
                    <p className="text-stone-500 mt-1">{foodData.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex rounded-xl bg-brand-50 px-3 py-1 font-bold text-brand-700">
                      Rs. {foodData.costPKR}
                    </span>
                    <p className="text-xs text-stone-400 mt-1">Est. Cost</p>
                  </div>
                </div>

                <div className="mt-6">
                   <h4 className="font-semibold text-stone-900 mb-4 tracking-tight">Estimated Macros</h4>
                   <MacroBlobs macros={foodData.macros} />
                   <p className="text-center text-sm font-medium text-stone-500 mt-4">
                     Total Calories: <span className="font-bold text-stone-900">{foodData.macros?.calories} kcal</span>
                   </p>
                </div>
              </div>

              {loadingStep === "swapping" && (
                <Card className="border-brand-200 bg-brand-50/50">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                    <RefreshCw className="h-8 w-8 text-brand-500 animate-spin" />
                    <p className="font-medium text-brand-900">Crafting a healthier alternative...</p>
                  </CardContent>
                </Card>
              )}

              {swapData && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8">
                  <div className="flex items-center gap-3 mb-4 text-brand-600">
                    <Sparkles className="h-5 w-5" />
                    <h3 className="text-xl font-bold tracking-tight">Hewn Swap</h3>
                  </div>
                  
                  <Card className="border-brand-200 shadow-md ring-4 ring-brand-50 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4">
                      <div className="inline-flex items-center rounded-full bg-brand-100 px-2.5 py-1 text-xs font-bold text-brand-700 shadow-sm">
                        -{foodData.macros?.calories - (swapData.macros?.calories || 0)} kcal
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <h4 className="text-2xl font-bold tracking-tight mb-2 pr-20">{swapData.swapName}</h4>
                      <p className="text-stone-600 mb-6 bg-stone-50 p-4 rounded-2xl border border-stone-100 leading-relaxed">
                        {swapData.flavorNote}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="rounded-2xl border border-stone-200 p-4">
                          <p className="text-xs text-stone-500 font-medium uppercase tracking-wider mb-2">Original</p>
                          <div className="flex justify-between items-end">
                            <span 
                              className="text-2xl font-bold text-stone-900 cursor-pointer hover:text-stone-700 transition"
                              onClick={() => openLesson('Calories')}
                            >
                              {foodData.macros?.calories}
                            </span>
                            <span className="text-sm font-medium text-stone-500 mb-1">kcal</span>
                          </div>
                          <div className="mt-3 flex gap-2 text-xs font-medium text-stone-500">
                            <button onClick={() => openLesson('Protein')} className="px-2 py-1 bg-stone-100 rounded-lg hover:bg-stone-200 transition">P: {foodData.macros?.protein}g</button>
                            <button onClick={() => openLesson('Carbs')} className="px-2 py-1 bg-stone-100 rounded-lg hover:bg-stone-200 transition">C: {foodData.macros?.carbs}g</button>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4">
                          <p className="text-xs text-brand-600 font-medium uppercase tracking-wider mb-2">Swapped</p>
                          <div className="flex justify-between items-end">
                            <span 
                              className="text-2xl font-bold text-brand-700 cursor-pointer hover:text-brand-800 transition"
                              onClick={() => openLesson('Calories')}
                            >
                              {swapData.macros?.calories}
                            </span>
                            <span className="text-sm font-medium text-brand-600 mb-1">kcal</span>
                          </div>
                          <div className="mt-3 flex gap-2 text-xs font-medium text-brand-700">
                            <button onClick={() => openLesson('Protein')} className="px-2 py-1 bg-brand-100 rounded-lg hover:bg-brand-200 transition">P: {swapData.macros?.protein}g</button>
                            <button onClick={() => openLesson('Carbs')} className="px-2 py-1 bg-brand-100 rounded-lg hover:bg-brand-200 transition">C: {swapData.macros?.carbs}g</button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 flex justify-between items-center pt-4 border-t border-stone-100">
                        <span className="text-sm text-stone-500 font-medium">Est. PKR {swapData.costPKR} <span className="text-stone-400 font-normal">/ serving</span></span>
                        <Button variant="ghost" className="text-brand-600 hover:text-brand-700 hover:bg-brand-50" size="sm">
                          Save to Plan <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
