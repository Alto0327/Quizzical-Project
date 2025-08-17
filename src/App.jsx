import { useState } from 'react'
import './App.css'
import StartQuiz from './components/StartQuiz'
import Quizzical from './components/Quizzical'

function App() {
    const [startQuiz, setStartQuiz] = useState(false)
    
    const toggleQuiz = () => {
        setStartQuiz(!startQuiz)
    }    
    console.log(startQuiz)
  return (
    <>
      {startQuiz ? 
        <>
          <h1>Screen 2</h1>
          <Quizzical />
        </>
        : 
       <StartQuiz startingQuiz={toggleQuiz}/>
      }
    </>
  )
}

export default App
