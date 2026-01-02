import React, { useEffect, useRef } from 'react'

const PreviousProp = (prop) => {
    let prevValue = useRef();
    useEffect(() => {
       prevValue.current = prop.item
    })
    const prevProp = prevProp.current;
  return (
    <>
      <h2>This is Previous State in React JS</h2>
      <h3>Current Value: {prop.item}</h3>
      <h3>Previous Value: {prevProp}</h3>
    </>
  )
}

export default PreviousProp
