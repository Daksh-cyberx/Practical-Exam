import React from 'react'
import Child from './Child';

const Parent = () => {
    const Fname = "Daksh";
    const ages = 18;
  return (
    <>
    <h1>passing props from parent to child component</h1>
    <Child name={Fname} age={ages}/>
    </>
  )
}

export default Parent