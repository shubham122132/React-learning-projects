import {useState} from 'react';

function ArrayObjectToState() {
    const[counters,setCounters]= useState([{id : 1, value : 0}]);


    const addCopunters = () => {
        const newCounter = {id: counters.length + 1, value: 0};
        setCounters([...counters, newCounter]);
    };

    const incrementCounter = (id) => {
        setCounters(counters.map(counter =>
            counter.id === id ? {...counter, value: counter.value + 1} : counter

        ));
    };
    const decrementCounter = (id) => {
        setCounters(counters.map(counter =>
            counter.id === id ? {...counter, value: counter.value - 1} : counter
        ));
    }
    return (
    <div>
        <button onClick={addCopunters}>Add Counter</button>
        <ul>
            {counters.map(counter => (
                <li key={counter.id}>
                    Counter {counter.id} : {counter.value}
                    <button onClick={() =>incrementCounter(counter.id)}>Incement</button>
                    <button onClick={() =>decrementCounter(counter.id)}>Decrement</button>
                </li>
            ))}
        </ul>
    </div>
    );
}
export default ArrayObjectToState;