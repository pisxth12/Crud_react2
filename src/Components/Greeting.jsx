import React from 'react'

const Greeting = ({name,balance,height}) => {
    
    // console.log(props);
    // const name = props.name;
    // const balance = props.balance;
    // const height =  props.height;
    // console.log(name);
    // console.log(balance);
    // console.log(height);
    // const {name , balance,height} = props
  return (
    <div>
      <h1>Name :{name}</h1>
      <hr />
      <h1>Height  :{height}</h1>
      <h1>Balance :{balance}</h1>
      <br />
      <br />

    </div>
  )
}

export default Greeting
