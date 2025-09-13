import { useState } from 'react'
import './App.css'

import Quiz from './pages/Quiz'
import Home from './pages/Home'
import Result from './pages/Result'

//Importing the Browserrouter, router, routes
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom"

function App() {
  
  const [user, setUser] = useState("")
  const [score, setScore] = useState(0)
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/home' element={<Home  user={user} setUser={setUser}/>} />

      <Route path='/quiz' element={<Quiz setScore={setScore} user={user} />} />
      <Route path="*" element={<Navigate to="/home"/>} />
      <Route path='/result' element={<Result user={user} score={score} />}/>
    </Routes>
    </BrowserRouter>
    
   
    
  
  )
}

export default App
