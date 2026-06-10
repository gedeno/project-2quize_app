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
    return (
        <div className="Fdiv">
            <h3>Q1 {quations[0].quation} </h3>
            <div className="Sdiv">
                <button><h3>A/ {quations[0].options[0]}</h3></button><br />
                <button><h3>B/ {quations[0].options[1]}</h3></button><br />
                <button><h3>C/ {quations[0].options[2]}</h3></button><br />
                <button><h3>D/ {quations[0].options[3]}</h3></button><br />
            </div>
        </div>
    );
}