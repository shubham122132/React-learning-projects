import {useState,useEffect} from "react";


function MouseTracker() {
    const [position, setPosition] = useState({x:0,y:0});

    useEffect(()=>{
        const updateMousePosition = (e) => {
            setPosition({x:e.clientX, y:e.clientY});
        };
        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
        };
        
    },[]);

    return(
        <>
            <h1 style={{color: 'green'}}>Mouse Tracker Component</h1>
            <h2>Mouse Position: ({position.x}, {position.y})</h2>
        </>
    )
}

export default MouseTracker;