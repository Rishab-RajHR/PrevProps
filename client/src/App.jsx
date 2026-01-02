import React, { useState } from 'react'
import PreviousProp from './PreviousProp'

const App = () => {
  const [data, setData] = useState(0);
  function updateData(){
    //  setData(data + 1)
    let randomValue = Math.floor(Math.random()* 10)
    setData(randomValue)
  }
  return (
    <div>
      <h2>This is App.jsx File</h2>
      <PreviousProp item={data} />
      <button onClick={updateData}>Update</button>
    </div>
  )
}

export default App
