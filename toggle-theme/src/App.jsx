import React, { useState } from 'react'

const App = () => {
  const[theme,setTheme]=useState("light")

  const lightTheme=()=>{
    setTheme("light")
  }
  const darkTheme=()=>{
    setTheme("dark")
  }
  return (
    <div className={`theme-container ${theme}`}>
      <div className='btn-container'>
        <button id='light' onClick={lightTheme}>LIght</button>
           <button id='dark' onClick={darkTheme}>Dark</button>
      </div>

    </div>
  )
}

export default App