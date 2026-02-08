
import Answers from "./Answers";
import QuestionTimer from "./QuestionTimer";
import Questions from "../questions";
import { useState } from "react";

export default function Question({index, onSelectAnswer, onSkipAnswer }) {
   const [answer, setAnswer] = useState({
    selectedAnswer: '',
    isCorrect: null
   });

   let timer= 10000;

   if(answer.selectedAnswer) {
    timer = 1000;
   }

   if(answer.isCorrect !== null) {
    timer = 1000;
   }

   let answerState= '';
   if(answer.selectedAnswer && answer.isCorrect !== null) {
    answerState = answer.isCorrect  ?  'correct' : 'wrong';
   }else if (answer.selectedAnswer) {
    answerState = 'answered';
   }
   function handleSelectAnswer(answer) {
    setAnswer({
        selectedAnswer: answer,
        isCorrect: null
    });
    setTimeout(() => {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: Questions[index].answers[0] === answer
        })

    }, 1000);
    setTimeout(() => {
        onSelectAnswer(answer);
    }, 2000);
   }
   return <div id="question">
                    <QuestionTimer key={timer} timeout={timer} 
                    onTimeOut={answer.selectedAnswer === '' ? onSkipAnswer : null} mode={answerState} />
                    <h2> {Questions[index].text} </h2>
                   <Answers  answers={Questions[index].answers} 
                            selectedAnswer={answer.selectedAnswer}
                            answerState={answerState}
                            onSelect={handleSelectAnswer} />
                </div>
}