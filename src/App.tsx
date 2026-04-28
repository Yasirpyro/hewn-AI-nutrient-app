/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AppLayout } from "@/src/components/layout/AppLayout"
import MealPlanner from "@/src/pages/MealPlanner"
import SnapToSwap from "@/src/pages/SnapToSwap"
import Coach from "@/src/pages/Coach"
import Leaderboard from "@/src/pages/Leaderboard"
import Profile from "@/src/pages/Profile"
import { MicroLessonProvider } from "@/src/context/MicroLessonContext"
import { GlobalProvider } from "@/src/context/GlobalContext"

export default function App() {
  return (
    <BrowserRouter>
      <GlobalProvider>
        <MicroLessonProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<MealPlanner />} />
              <Route path="/snap" element={<SnapToSwap />} />
              <Route path="/coach" element={<Coach />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </AppLayout>
        </MicroLessonProvider>
      </GlobalProvider>
    </BrowserRouter>
  )
}

