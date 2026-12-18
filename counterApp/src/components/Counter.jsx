import React, { use } from 'react'
import { useState } from 'react';

function Counter() {

    const [count, setCount] = useState(0)


    function increment() {
        setCount(count + 1)
        console.log(count);
    }

    function decrement(){
        setCount(count-1)
    }

    function reset(){
        setCount(0)
    }


    return (
        <div>

            <h3>{count}</h3>
            <button className='btn btn-primary' onClick={increment}>Increment</button>
            <button className='btn btn-primary' onClick={decrement}>Decrement</button>
            <button className='btn btn-primary' onClick={reset}>Reset</button>
        </div>
    )
}

export default Counter