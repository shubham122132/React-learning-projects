import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0)
    const[step,setStep] = useState(1)


    const incrementCount = ()=>{
        setCount(count+step);
    }

     const decrementCount = ()=>{
        if(count-step >= 0 ){
        setCount(count-step)
    }
    else{
        setCount(count)
        }
    }

    return (
    <>
        <h1>Counter Number : {count}</h1>
        <input type="number" value={step} placeholder='Enter a Number'
            onChange={(e) => setStep(parseInt(e.target.value))} />
        <div className="card">
            <button onClick={incrementCount}>
            Increment
            </button>
            <button onClick={decrementCount}>Decrement</button>
        </div>
    </>
  )
}

export default Counter;