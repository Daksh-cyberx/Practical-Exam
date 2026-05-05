import React from 'react'
import Child from './Child';

const Parent = () => {
    const Fname = "Daksh";
    const ages = 18;
  return (
    <>
    <Child name={Fname} age={ages}/>
    </>
  )
}

export default Parent