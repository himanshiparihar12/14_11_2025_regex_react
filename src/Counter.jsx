import React , {useState} from 'react'

const Counter = () => {
    const [count , setCount] = useState(5)

    const increament = () => {
        setCount(count+1)

    }


    const decreament = () => {
        setCount(count-1)

    }

    function multiply ()
    {
        setCount(count*2)
    }
  return (
    <div>
       <h1> Count : {count}</h1>
      <button onClick={increament}>+</button>
      <button onClick={decreament}>-</button>
      <button onClick={multiply}>*</button>
    </div>
  )
}

export default Counter
