export default function StartQuiz({startingQuiz}){

    return(
        <>
            <h1>Quizzical</h1>
            <p>Some description if needed</p>
            <button onClick={startingQuiz}>Start Quiz</button>
        </>
    )
}