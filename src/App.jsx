import { useState } from 'react'
import Header from './components/Header'

function MyButton({text, onClick, counter}){
    const mystyle = (text !== 'Reset!') ? {} : {margin: 20, display:'block'};
    return(
        <button style={mystyle} onClick={onClick}>
            {text}
        </button>
    );
}

function MyCounter({counter}){
    return(
        <span style={{margin: 20}}>{counter}</span>
    )
}

function App() {
    const students = ['Sandhika', 'Doddy', 'Erik'];
    const [likes, setLikes] = useState(0);
    const [counter, setCounter] = useState(0);

    function handleClick(){
        setLikes(likes + 1);
    }

    function increment(){
        setCounter(counter + 1);
    }

    function reset(){
        setCounter(0);
    }

    function decrement(){
        setCounter(counter - 1);
    }

    return(
        <>
            <Header />
            <Header name="Pak Dhika" />
            <ul>
                {
                    students.map((student)=>(
                        <li key={student}>{student}</li>
                    ))
                }
            </ul>
            <button onClick={handleClick}>Like ({likes})</button><br />
            <MyButton text={'+'} onClick={increment} counter={counter} />
            <MyCounter counter={counter} />
            <MyButton text={'-'} onClick={decrement} counter={counter} />
            <MyButton text={'Reset!'} onClick={reset} counter={counter} />
        </>
    );
}

export default App
