import { use, useState } from "react";
import "./quiz_app.css"
export const Main_core = () => {
    const quations = [
    { quation : 'what does CPu stand for?',
        options : ['centtral processing unit' , 'compter power unit', 'centeral program unit' , 'control processing unit'],
        answer :'centtral processing unit'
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
    
    const[count ,setcount] =  useState(0)

    const Q_changer = () => {
        setcount(count +1)
    }
    const Q_back = () => {
        setcount(count -1)
    }
        
    return (
        <div className="Fdiv">
            <h1>Q{count + 1} {quations[count].quation} </h1>
            <div className="Sdiv">
                <h3 className="choo" ><input name="choice" type="radio" value={'A'}></input>A/ {quations[count].options[0]}</h3>
                <h3 className="choo"><input name="choice" type="radio" value={'B'}></input>B/ {quations[count].options[1]}</h3>
                <h3 className="choo"><input name="choice" type="radio" value={'C'}></input>C/ {quations[count].options[2]}</h3>
                <h3 className="choo"><input name="choice" type="radio" value={'D'}></input>D/ {quations[count].options[3]}</h3>
            </div>
            {
              
                count!= quations.length -1 && (<button className="sub_button" onClick={Q_changer}><h3>submit</h3></button>)
            }
            {
                count!= 0 && <button className="sub_button2" onClick={Q_back}><h3>back</h3></button>  
            }
        </div>
    );
}