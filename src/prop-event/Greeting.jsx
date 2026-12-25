import React from 'react'
import Childprop from './childprop';

function Greeting(props) {    //we can parameter destrucuring direct in place of props
//    const firstname=props.firstname;
//    const lastname=props.lastname;
     const {firstname,lastname}=props;
  return (
    <div>
  {/* <h1>Hello {props.firstname} {props.lastname}</h1> */}
  {/* <h1>Hello {firstname} {lastname}</h1> */}
 <Childprop {...props}/>

    </div>
  )
}

export default Greeting
