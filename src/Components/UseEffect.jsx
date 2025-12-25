import { useState,useEffect } from "react";

function UseEffect() {
    const [count , setCount] = useState(0);
    useEffect(()=>{
        console.log("Use Effect Called");
        document.title = `Count : ${count}`;
    },[count]);

    const handelCount = () => {
        setCount(count + 1);
    }
    return(
        <>
            <h1 style={{color: 'blue'}}  >Use Effect Component</h1>
            <button onClick={handelCount}>Increament</button>
        </>
    )
}

export default UseEffect;