import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";

const questions =[
  {
    question:"What is React?",
    options:["Library","Framework","language"],
    answer : "Library"
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook", "Microsoft"],
    answer: "Facebook"
  },
  {
    question: "What is the command to create a new React app using Create React App?",
    options: ["npm install react-app", "npx create-react-app myApp", "react new myApp"],
    answer: "npx create-react-app myApp"
  },
  {
    question: "What hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useContext"],
    answer: "useState"
  },
  {
    question: "Which hook is used to perform side effects in React?",
    options: ["useEffect", "useReducer", "useMemo"],
    answer: "useEffect"
  },
  {
    question: "What is the default port where React development server runs?",
    options: ["3000", "5000", "8080"],
    answer: "3000"
  },
  {
    question: "What is used to pass data to a component from outside?",
    options: ["state", "props", "hooks"],
    answer: "props"
  },
  {
    question: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML"],
    answer: "JavaScript XML"
  },
  {
    question: "Which method is used to render React content into the DOM?",
    options: ["ReactDOM.render()", "React.render()", "renderDOM()"],
    answer: "ReactDOM.render()"
  },
  {
    question: "Which of the following is true about React keys?",
    options: [
      "They help identify unique elements in a list",
      "They are required for all HTML elements",
      "They improve CSS styling"
    ],
    answer: "They help identify unique elements in a list"
  }

]


const Quiz = ({setScore, user}) => {

 useEffect(() =>{
    if(!user){
        navigator("/")
    }
   },[user])
  
  const [questionIdx, setQuestionIdx] = useState(0);
   const navigator = useNavigate();


  const handleAns = (selectedAns) => {
    const isCorrect = selectedAns === questions[questionIdx].answer;
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
    

    if (questionIdx < questions.length-1){
      setQuestionIdx(prevIdx => prevIdx + 1);
    }else{
      navigator("/result")
    }
  };
  return (
    <div>
    <h1 className='mb-5 font-semibold'>Quiz Page...!</h1>
    <h2 className='mb-2 font-semibold'>
      {questionIdx+1}. 
      {questions[questionIdx].question}</h2>

    {questions[questionIdx].options.map((option, idx) => (
      <button key={idx} onClick={() => handleAns(option)} >{option}</button>
    ))}
    <br /><br /><br /><br /><br />
    <button><a href="/home">Back to Home</a></button>
    </div>
  )
}

export default Quiz