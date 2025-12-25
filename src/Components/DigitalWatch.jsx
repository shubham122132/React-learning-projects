import { useState,useEffect, use } from "react";

function DigitalWatch(){

    const[time, setTime] = useState(new Date());

    useEffect(()=>{
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timerId);
    },[]);
    
    const timeformat = time.toLocaleTimeString('en-Us',
        {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        }
    );
    return(
        < div className="watch-container">
            <div className="watch">
                <h2>{timeformat}</h2>
            </div>
        </div>
    );
}

export default DigitalWatch;