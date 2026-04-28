import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Plus, Search, Sparkles, Flame, Clock, ChevronRight, CookingPot, ExternalLink, X, Check } from "lucide-react"
import { Button } from "@/src/components/ui/Button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card"
import { getMealOptionsJSON, getRecipeJSON } from "@/src/services/geminiService"
import { useMicroLesson } from "@/src/context/MicroLessonContext"
import { useGlobalContext } from "@/src/context/GlobalContext"

export default function MealPlanner() {
  const [budget, setBudget] = useState(400)
  const [loading, setLoading] = useState(false)
  
  const [ingredientInput, setIngredientInput] = useState("")
  const [ingredients, setIngredients] = useState<string[]>(["Eggs", "Potato", "Onion"])
  
  const [meals, setMeals] = useState<any[]>([])
  const [selectedMeal, setSelectedMeal] = useState<any | null>(null)
  
  const [recipeLoading, setRecipeLoading] = useState(false)
  const [recipe, setRecipe] = useState<any | null>(null)
  const [addedToLog, setAddedToLog] = useState(false)

  const { openLesson } = useMicroLesson()
  const { addPlannedMeal } = useGlobalContext()

  const handleAddIngredient = () => {
    if (ingredientInput.trim() && !ingredients.includes(ingredientInput.trim())) {
      setIngredients([...ingredients, ingredientInput.trim()])
      setIngredientInput("")
    }
  }

  const handleRemoveIngredient = (ing: string) => {
    setIngredients(ingredients.filter(i => i !== ing))
  }

  const handleGenerate = async () => {
    setLoading(true)
    setMeals([])
    setSelectedMeal(null)
    setRecipe(null)
    setAddedToLog(false)
    
    try {
      const options = await getMealOptionsJSON(ingredients, budget)
      setMeals(options)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectMeal = async (meal: any) => {
    setSelectedMeal(meal)
    setRecipeLoading(true)
    setAddedToLog(false)
    
    try {
      const recipeData = await getRecipeJSON(meal.name)
      setRecipe(recipeData)
    } catch (error) {
      console.error(error)
    } finally {
      setRecipeLoading(false)
    }
  }

  const handleAddToLog = () => {
    if (selectedMeal && recipe) {
      addPlannedMeal({
        id: crypto.randomUUID(),
        name: recipe.name || selectedMeal.name,
        macros: selectedMeal.macros
      })
      setAddedToLog(true)
    }
  }

  const LoadingAnimation = () => (
    <div className="flex h-full flex-col items-center justify-center space-y-6 py-12">
      <div className="relative h-24 w-24">
        {/* Pot */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 flex items-center justify-center text-stone-300"
        >
          <CookingPot className="h-20 w-20" />
        </motion.div>
        {/* Steam */}
        <motion.div 
          animate={{ y: [10, -20], opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
          className="absolute right-6 top-0 text-stone-200"
        >
          <div className="h-6 w-1 rounded-full bg-stone-200" />
        </motion.div>
        <motion.div 
          animate={{ y: [15, -15], opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, delay: 0.4, ease: "easeOut" }}
          className="absolute left-6 top-2 text-stone-200"
        >
          <div className="h-8 w-1.5 rounded-full bg-stone-200" />
        </motion.div>
        <motion.div 
          animate={{ y: [5, -25], opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.8, ease: "easeOut" }}
          className="absolute left-1/2 top-1 text-stone-200"
        >
          <div className="h-5 w-1 rounded-full bg-stone-200" />
        </motion.div>
      </div>
      <div className="text-center">
        <motion.p 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="font-medium text-stone-900"
        >
          Cooking up desi ideas...
        </motion.p>
        <p className="mt-1 text-sm text-stone-500">Matching PKR {budget} with your ingredients</p>
      </div>
    </div>
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 mb-2">Plan your day</h1>
        <p className="text-stone-500">Build a day of eating around your PKR budget and macros.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-6 md:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Daily Targets</CardTitle>
              <CardDescription>Set your baseline for today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-stone-700">Grocery Budget / Meal</label>
                  <span className="font-semibold text-brand-600">Rs. {budget}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="2000" 
                  step="50"
                  value={budget} 
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-stone-700">Available Ingredients</label>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                  <input 
                    type="text" 
                    value={ingredientInput}
                    onChange={(e) => setIngredientInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddIngredient()}
                    placeholder="E.g. Chicken, Daal, Atta..." 
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <AnimatePresence>
                    {ingredients.map(ing => (
                      <motion.span 
                        key={ing}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
                      >
                        {ing} 
                        <button onClick={() => handleRemoveIngredient(ing)} className="hover:text-stone-900 ml-1">
                          <X className="h-3 w-3" />
                        </button>
                      </motion.span>
                    ))}
                  </AnimatePresence>
                  <button 
                    onClick={handleAddIngredient}
                    disabled={!ingredientInput.trim()}
                    className="inline-flex items-center gap-1 rounded-full border border-dashed border-stone-300 px-3 py-1 text-xs font-medium text-stone-500 hover:bg-stone-50 disabled:opacity-50"
                  >
                    <Plus className="h-3 w-3" /> Add
                  </button>
                </div>
              </div>

              <Button onClick={handleGenerate} className="w-full" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 animate-spin text-brand-100" /> 
                    Crafting menu...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" /> 
                    Generate Options
                  </span>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 md:col-span-7">
          {loading ? (
             <Card className="h-full flex flex-col justify-center items-center min-h-[400px]">
               <LoadingAnimation />
             </Card>
          ) : meals.length > 0 && !selectedMeal ? (
            <div className="space-y-4">
              <h3 className="font-semibold text-stone-900">Recommended for you</h3>
              <div className="grid gap-4">
                {meals.map((meal: any, idx) => (
                  <motion.div
                    key={meal.id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:border-brand-300 hover:shadow-md cursor-pointer transition-all" onClick={() => handleSelectMeal(meal)}>
                      <div className="flex p-5">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-lg text-stone-900">{meal.name}</h4>
                            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
                              Rs. {meal.costPKR}
                            </span>
                          </div>
                          <p className="text-sm text-stone-500 line-clamp-2">{meal.description}</p>
                          <div className="flex gap-4 pt-2">
                            <button onClick={(e) => { e.stopPropagation(); openLesson('Calories'); }} className="flex items-center gap-1.5 opacity-80 hover:bg-stone-50 p-1 rounded transition">
                              <Flame className="h-4 w-4 text-orange-500" />
                              <span className="text-xs font-medium text-stone-700">{meal.macros?.calories} kcal</span>
                            </button>
                            <div className="flex items-center gap-2 text-xs font-medium">
                              <button onClick={(e) => { e.stopPropagation(); openLesson('Protein'); }} className="text-stone-600 hover:bg-stone-50 p-1 rounded transition">P: <span className="text-brand-600 font-bold">{meal.macros?.protein}g</span></button>
                              <span className="text-stone-300">•</span>
                              <button onClick={(e) => { e.stopPropagation(); openLesson('Carbs'); }} className="text-stone-600 hover:bg-stone-50 p-1 rounded transition">C: <span className="text-amber-600 font-bold">{meal.macros?.carbs}g</span></button>
                              <span className="text-stone-300">•</span>
                              <button onClick={(e) => { e.stopPropagation(); openLesson('Fats'); }} className="text-stone-600 hover:bg-stone-50 p-1 rounded transition">F: <span className="text-rose-500 font-bold">{meal.macros?.fats}g</span></button>
                            </div>
                          </div>
                        </div>
                        <div className="ml-4 flex items-center justify-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-50 text-stone-400">
                            <ChevronRight className="h-5 w-5" />
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : selectedMeal ? (
            <Card className="h-full border-brand-200 ring-4 ring-brand-50/50">
              {recipeLoading ? (
                <div className="flex h-[400px] flex-col items-center justify-center">
                  <Sparkles className="h-8 w-8 animate-spin text-brand-500 mb-4" />
                  <p className="font-medium">Writing out the recipe for {selectedMeal.name}...</p>
                </div>
              ) : recipe ? (
                <div className="p-0">
                  <div className="p-6 pb-0 flex justify-between items-start">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 mb-2">
                        Rs. {selectedMeal.costPKR} • Selected
                      </span>
                      <h3 className="text-2xl font-bold tracking-tight mb-2">{recipe.name || selectedMeal.name}</h3>
                      
                      <div className="flex flex-wrap gap-3 mt-4">
                         <button onClick={() => openLesson('Protein')} className="flex flex-col rounded-xl bg-stone-50 hover:bg-stone-100 hover:shadow-sm transition p-3 flex-1 min-w-[80px] text-left">
                           <span className="text-xs text-stone-500">Protein</span>
                           <span className="font-bold text-stone-900">{selectedMeal.macros?.protein}g</span>
                         </button>
                         <button onClick={() => openLesson('Carbs')} className="flex flex-col rounded-xl bg-stone-50 hover:bg-stone-100 hover:shadow-sm transition p-3 flex-1 min-w-[80px] text-left">
                           <span className="text-xs text-stone-500">Carbs</span>
                           <span className="font-bold text-stone-900">{selectedMeal.macros?.carbs}g</span>
                         </button>
                         <button onClick={() => openLesson('Fats')} className="flex flex-col rounded-xl bg-stone-50 hover:bg-stone-100 hover:shadow-sm transition p-3 flex-1 min-w-[80px] text-left">
                           <span className="text-xs text-stone-500">Fats</span>
                           <span className="font-bold text-stone-900">{selectedMeal.macros?.fats}g</span>
                         </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => { setSelectedMeal(null); setRecipe(null) }} 
                      className="text-stone-400 hover:text-stone-700 bg-stone-100 p-2 rounded-full"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="divide-y divide-stone-100 mt-6 px-6">
                    <div className="py-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="h-4 w-4 text-stone-400" />
                        <h4 className="font-semibold">Details</h4>
                      </div>
                      <p className="text-sm text-stone-600">Prep time: {recipe.prepTime}</p>
                      <p className="text-sm text-stone-600 mt-1">Cook time: {recipe.cookTime}</p>
                    </div>

                    <div className="py-6">
                      <h4 className="font-semibold mb-3">Ingredients</h4>
                      <ul className="space-y-2">
                        {recipe.ingredients?.map((ing: string, i: number) => (
                          <li key={i} className="flex gap-2 text-sm">
                            <span className="text-brand-500 mt-0.5">•</span>
                            <span className="text-stone-700">{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="py-6">
                      <h4 className="font-semibold mb-3">Instructions</h4>
                      <ol className="space-y-4">
                        {recipe.steps?.map((step: string, i: number) => (
                          <li key={i} className="flex gap-3 text-sm">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-600">
                              {i + 1}
                            </span>
                            <span className="text-stone-700 pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="py-6 pt-4 text-center border-t border-stone-100">
                      <Button 
                        onClick={handleAddToLog} 
                        disabled={addedToLog}
                        className={`w-full sm:w-auto rounded-full px-8 py-5 shadow-sm transition-all ${addedToLog ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-brand-600 hover:bg-brand-700 text-white'}`}
                      >
                        {addedToLog ? (
                          <span className="flex items-center gap-2">
                            <Check className="h-4 w-4" /> Added to Daily Log
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Plus className="h-4 w-4" /> Add to Daily Log
                          </span>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}
            </Card>
          ) : (
            <div className="flex h-full flex-col items-center justify-center space-y-4 rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50/50 p-8 text-center min-h-[400px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-medium text-stone-900">Awaiting your input</h3>
                <p className="mt-1 max-w-xs text-sm text-stone-500">
                  Set your budget and ingredients, and Hewn will generate a personalized desi meal plan.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
