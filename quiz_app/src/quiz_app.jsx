import { use, useState } from "react";
import "./quiz_app.css"
import { useNavigate } from "react-router-dom";

export const Main_core = () => {
    const [ans, setAns] = useState(null)
    const quations = [  
    { quation : 'what does CPu stand for?',
        options : ['central processing unit' , 'compter power unit', 'centeral program unit' , 'control processing unit'],
        answer :'central processing unit'
    },
    {
        quation : 'which device is used to enter used to enter data into a computer?',
        options : ['monitor','printer','keyboard', 'speaker'],
        answer : 'keyboard'
    },
    {
        quation : 'which one of ther following  is an operating system?',
        options : ['windows' , 'microsoft word' , 'google chrome' , 'photoshope'],
        answer : 'windows'
    },
    {
        quation : 'what is the brain of the computer?',
        options : ['ram','cpu', 'hard disk' , 'monitor'],
        answer : 'cpu'
    },
    {
        quation : 'which unit is used to measure computer memory?',
        options : ['meter', 'byte' , 'liter' , 'watt'],
        answer : 'byte'
    }
]
    const navigate = useNavigate()
    const[count ,setcount] =  useState(0)

    const Q_changer = () => {
        setcount(count +1)
    }
    const Q_back = () => {
        setcount(count -1)
    }
    const[score , setscore] = useState(0)
    const ansCheck =(e) => {
        if(quations[count].answer === ans){
            const temp = score+1
            setscore(temp)
        }
        
        setcount(count +1)
    }
    const anssetter = (e) => {
        setAns(e.target.value)
        console.log(e.target.value)
    }
    console.log(score)
    if(count == quations.length)
            navigate(`/score/${score}`)   
    return (
        <div className="Fdiv">
            <div className="ques">Q{count + 1} {quations[count].quation} </div>
            <div className="Sdiv">
                <div className="choo" ><input name="choice" type="radio" value={quations[count].options[0]} onClick={anssetter}></input>A/ {quations[count].options[0]}</div>
                <div className="choo"><input name="choice" type="radio" value={quations[count].options[1]} onClick={anssetter}></input>B/ {quations[count].options[1]}</div>
                <div className="choo"><input name="choice" type="radio" value={quations[count].options[2]} onClick={anssetter}></input>C/ {quations[count].options[2]}</div>
                <div className="choo"><input name="choice" type="radio" value={quations[count].options[3]} onClick={anssetter}></input>D/ {quations[count].options[3]}</div>
            </div>
            <div>
                {
                    count!= 0 && <button className="back" onClick={Q_back}><h3>back</h3></button>  
                }
                <button className="sub_button" onClick={ansCheck}><h3>submit</h3></button>
            </div>
        </div>
    );
}