import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Sparkles } from 'lucide-react';
import { generateMicroLesson } from '@/src/services/geminiService';

interface MicroLessonContextType {
  openLesson: (topic: string) => void;
}

const MicroLessonContext = createContext<MicroLessonContextType | undefined>(undefined);

export function MicroLessonProvider({ children }: { children: React.ReactNode }) {
  const [topic, setTopic] = useState<string | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Cache to avoid repeat API calls as per PRD
  const [cache, setCache] = useState<Record<string, string>>({});

  const openLesson = async (newTopic: string) => {
    setTopic(newTopic);
    if (cache[newTopic]) {
      setLesson(cache[newTopic]);
      return;
    }
    
    setLoading(true);
    setLesson(null);
    try {
      const result = await generateMicroLesson(newTopic);
      setLesson(result || "Could not load lesson.");
      setCache(prev => ({ ...prev, [newTopic]: result || "Could not load lesson." }));
    } catch (e) {
      setLesson("Failed to load lesson.");
    } finally {
      setLoading(false);
    }
  };

  const closeLesson = () => {
    setTopic(null);
    setLesson(null);
  };

  return (
    <MicroLessonContext.Provider value={{ openLesson }}>
      {children}
      <AnimatePresence>
        {topic && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLesson}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl overflow-hidden border border-brand-100"
            >
              <div className="absolute top-0 right-0 p-4">
                <button onClick={closeLesson} className="rounded-full bg-stone-100 p-2 text-stone-500 hover:bg-stone-200 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold tracking-tight text-stone-900 capitalize">{topic}</h3>
                  <p className="text-xs font-medium text-brand-600 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Micro-lesson
                  </p>
                </div>
              </div>
              
              <div className="min-h-[100px] flex items-center pt-2 border-t border-stone-100">
                {loading ? (
                  <div className="w-full flex flex-col items-center justify-center space-y-3 py-4 text-stone-400 font-medium">
                    <Sparkles className="h-6 w-6 animate-pulse text-brand-400" />
                    <p className="text-sm">Hewn is writing...</p>
                  </div>
                ) : (
                  <p className="text-stone-700 leading-relaxed text-sm">
                    {lesson}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MicroLessonContext.Provider>
  );
}

export const useMicroLesson = () => {
  const context = useContext(MicroLessonContext);
  if (!context) throw new Error("useMicroLesson must be used within MicroLessonProvider");
  return context;
};
