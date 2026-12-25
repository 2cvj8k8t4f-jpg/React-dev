import React from 'react'

function Defaultprop({age,fullname = "Amrit Singh"}) {
  return (
    <div>
     <h1>Hello {fullname} {age}</h1>

    </div>
  )
}

export default Defaultprop