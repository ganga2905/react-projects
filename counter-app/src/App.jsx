import React, { useState } from 'react'

const App = () => {
  const[count,setCount]=useState(0)

  const increament=()=>{
    setCount(count=>count+1)

  }
  const decreament=()=>{
    setCount(count=>count-1)
  }
  const reset=()=>{
    setCount(0)
  }
  return (
    <div>
      <div className="container">
        <div className="timer">
          <h3>Count:{count}</h3>
        </div>
        <div className="btn-container">
          <button onClick={increament}>Increament</button>
              <button onClick={decreament}>Increament</button>
                  <button onClick={reset}>Reset</button>
        </div>
      </div>

    </div>
  )
}

export default App