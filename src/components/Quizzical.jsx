import { useState, useEffect } from "react"
import { decode } from 'html-entities';

export default function Quizzical(){
    const [quizData, setQuizData] = useState([])
    const [answers, setAnswers]= useState({})
    const [submit, setSubmit] = useState(false)
    const [reload, setReload] = useState(0)
    
    useEffect(()=>{
        fetch("https://opentdb.com/api.php?amount=10&category=9")
            .then(res => res.json())
            .then(data => {
                const shuffledData = data.results.map(q => ({
                    ...q,
                    mixedAnswers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
                }));
                setQuizData(shuffledData)
                console.log(data.results)
        })
        .catch(err => console.error("Error fetching quiz data:", err))

    },[reload])

    function newQuiz(){
        setSubmit(false)
        setAnswers({})
        setReload(prev => prev+1)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmit(true);  
    }

    const totalCorrect = quizData.reduce((sum, q, i) => {
        return sum + (q.correct_answer === answers[i] ? 1 : 0);
    }, 0);

    

    return(
        <form onSubmit={handleSubmit}> 
            {quizData.map((question, index)=> {
                return (
                    <fieldset key={index}>
                        <h3 key={index}>{decode(question.question)}</h3>
                        {question.mixedAnswers.map((ans, i) => {
                        const isCorrect = ans === question.correct_answer;
                        const isSelected = ans === answers[index];
                        return (
                            <label
                            key={i}
                            style={{
                                backgroundColor: submit && isCorrect ? "lightgreen" : isSelected && submit ? "salmon":"transparent",
                                border: isSelected ? "2px solid blue" : "1px solid gray",
                                padding: "5px"
                            }}
                            >
                            <input 
                                type="radio"
                                value={ans} 
                                name={`question-${index}`}  
                                checked={answers[index] === ans} 
                                onChange={() => setAnswers(prev => ({
                                    ...prev,
                                    [index]:ans
                                }))}
                                disabled={submit} 
                            />
                            {decode(ans)}
                            </label>
                        )
                        })}
                    </fieldset>
                )
            })}
            {submit ?
            <>
                <p>{`${totalCorrect} / ${quizData.length} Correct!`}</p>
                <button type="button" onClick={newQuiz}>New Quiz</button>
            </> 
            : 
            <input type="submit"/>
            }
        </form>
    )
}

